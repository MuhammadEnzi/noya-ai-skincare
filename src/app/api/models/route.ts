import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const token = process.env.REPLICATE_API_TOKEN;
    
    if (!token) {
      return NextResponse.json({
        error: 'REPLICATE_API_TOKEN not configured'
      });
    }

    // Popular chat models untuk skincare AI
    const recommendedModels = [
      {
        name: 'Llama-2 70B Chat (Current)',
        code: 'meta/llama-2-70b-chat',
        description: 'Most capable, best for detailed skincare advice',
        speed: 'Slow but thorough',
        cost: 'Higher',
        version: '02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3'
      },
      {
        name: 'Llama-2 13B Chat',
        code: 'meta/llama-2-13b-chat', 
        description: 'Good balance of quality and speed',
        speed: 'Medium',
        cost: 'Medium',
        version: null // Will be fetched
      },
      {
        name: 'Mistral 7B Instruct',
        code: 'mistralai/mistral-7b-instruct-v0.1',
        description: 'Fast and efficient for basic skincare advice',
        speed: 'Fast',
        cost: 'Lower',
        version: null // Will be fetched
      }
    ];

    // Try to fetch latest versions for each model
    const modelsWithVersions = await Promise.all(
      recommendedModels.map(async (model) => {
        if (model.version) return model; // Already have version
        
        try {
          const response = await fetch(`https://api.replicate.com/v1/models/${model.code}`, {
            headers: {
              'Authorization': `Token ${token}`,
            }
          });
          
          if (response.ok) {
            const data = await response.json();
            return {
              ...model,
              version: data.latest_version?.id || 'Version not available',
              url: `https://replicate.com/${model.code}`
            };
          } else {
            return {
              ...model,
              version: 'Unable to fetch version',
              error: `API Error: ${response.status}`
            };
          }
        } catch (error) {
          return {
            ...model,
            version: 'Fetch error',
            error: error instanceof Error ? error.message : 'Unknown error'
          };
        }
      })
    );

    return NextResponse.json({
      current_model: {
        name: 'Llama-2 70B Chat',
        code: 'meta/llama-2-70b-chat',
        version: '02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3',
        usage: 'Currently used in Noya AI'
      },
      available_models: modelsWithVersions,
      how_to_change: [
        '1. Update .env.local with new model version',
        '2. Or modify aiService.ts line ~77',
        '3. Restart development server'
      ],
      links: {
        explore: 'https://replicate.com/explore',
        llama_70b: 'https://replicate.com/meta/llama-2-70b-chat',
        llama_13b: 'https://replicate.com/meta/llama-2-13b-chat',
        mistral: 'https://replicate.com/mistralai/mistral-7b-instruct-v0.1'
      }
    });

  } catch (error) {
    return NextResponse.json({
      error: 'Failed to fetch model information',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}