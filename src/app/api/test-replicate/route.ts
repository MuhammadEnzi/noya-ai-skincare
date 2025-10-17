import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Check if Replicate API token is configured
    const token = process.env.REPLICATE_API_TOKEN;
    
    if (!token) {
      return NextResponse.json({
        status: 'error',
        message: 'REPLICATE_API_TOKEN tidak ditemukan di environment variables',
        setup_instructions: [
          '1. Sign up di https://replicate.com',
          '2. Get API token dari Account Settings → API Tokens', 
          '3. Update .env.local dengan: REPLICATE_API_TOKEN=your_token_here',
          '4. Restart development server'
        ]
      });
    }

    if (token === 'your_replicate_api_token_here' || token === 'r8_your_actual_token_here_from_replicate_dashboard') {
      return NextResponse.json({
        status: 'setup_needed',
        message: 'Please update .env.local dengan Replicate API token asli',
        token_format: 'r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        current_token: token.slice(0, 10) + '...'
      });
    }

    // Test connection to Replicate API
    try {
      const response = await fetch('https://api.replicate.com/v1/predictions', {
        method: 'GET',
        headers: {
          'Authorization': `Token ${token}`,
        }
      });

      if (response.ok) {
        return NextResponse.json({
          status: 'success',
          message: '✅ Replicate API connection berhasil!',
          api_status: 'Connected',
          token_valid: true,
          ready_for_chat: true
        });
      } else {
        return NextResponse.json({
          status: 'error',
          message: `❌ Replicate API error: ${response.status}`,
          possible_causes: [
            'Token tidak valid atau expired',
            'Token format salah', 
            'Account tidak aktif'
          ]
        });
      }
    } catch (apiError) {
      return NextResponse.json({
        status: 'error', 
        message: '❌ Tidak bisa connect ke Replicate API',
        error: apiError instanceof Error ? apiError.message : 'Unknown error'
      });
    }

  } catch (error) {
    return NextResponse.json({
      status: 'error',
      message: 'Server error saat test Replicate integration',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}