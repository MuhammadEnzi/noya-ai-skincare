import { NextRequest } from 'next/server';
import { aiService, type ChatMessage, type UserProfile } from '../../../services/aiService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, conversationHistory, userProfile }: {
      message: string;
      conversationHistory: ChatMessage[];
      userProfile?: UserProfile;
    } = body;

    if (!message) {
      return new Response(
        JSON.stringify({ success: false, error: 'Message is required' }),
        { status: 400 }
      );
    }

    // Create a readable stream for Server-Sent Events
    const encoder = new TextEncoder();
    
    const stream = new ReadableStream({
      async start(controller) {
        let isControllerClosed = false;
        
        // Helper to safely enqueue data
        const safeEnqueue = (data: string) => {
          if (!isControllerClosed) {
            try {
              controller.enqueue(encoder.encode(data));
            } catch (error) {
              console.error('Controller enqueue error:', error);
              isControllerClosed = true;
            }
          }
        };

        try {
          let fullMessage = '';
          
          // Get streaming AI response
          const result = await aiService.getAIResponseStreaming(
            message,
            (chunk: string) => {
              // Send chunk via SSE with safety check
              if (!isControllerClosed) {
                const data = JSON.stringify({ chunk });
                safeEnqueue(`data: ${data}\n\n`);
                fullMessage += chunk;
              }
            },
            conversationHistory || [],
            userProfile
          );

          // Send completion signal with recommendations
          if (!isControllerClosed) {
            const finalData = JSON.stringify({ 
              done: true, 
              recommendations: result.recommendations 
            });
            safeEnqueue(`data: ${finalData}\n\n`);
          }
          
          // Safely close controller
          if (!isControllerClosed) {
            isControllerClosed = true;
            try {
              controller.close();
            } catch (error) {
              console.error('Controller close error:', error);
            }
          }
        } catch (error) {
          console.error('Streaming AI Chat API Error:', error);
          
          // Send error as immediate response
          const errorMessage = "Maaf, sistem sedang bermasalah. Coba lagi dalam beberapa saat ya! 🙏";
          
          // Send error immediately without timing effects
          if (!isControllerClosed) {
            const data = JSON.stringify({ chunk: errorMessage });
            safeEnqueue(`data: ${data}\n\n`);
          }
          
          // Safely close controller in error case too
          if (!isControllerClosed) {
            const finalData = JSON.stringify({ done: true });
            safeEnqueue(`data: ${finalData}\n\n`);
            isControllerClosed = true;
            try {
              controller.close();
            } catch (closeError) {
              console.error('Controller close error in catch:', closeError);
            }
          }
        }
      }
    });

    // Return streaming response
    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('AI Chat Streaming API Error:', error);
    
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Internal server error',
        message: "Maaf, sistem sedang bermasalah. Coba lagi dalam beberapa saat ya! 🙏"
      }),
      { status: 500 }
    );
  }
}