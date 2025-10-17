import { NextRequest, NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiToken = process.env.REPLICATE_API_TOKEN;
    
    if (!apiToken) {
      return NextResponse.json({ error: 'No API token configured' }, { status: 500 });
    }

    // Try to fetch some popular models to test
    const modelsToTest = [
      // Llama models
      'meta/llama-2-70b-chat',
      'meta/llama-2-13b-chat',
      'meta/llama-2-7b-chat',
      // Mistral models  
      'mistralai/mistral-7b-v0.1',
      'mistralai/mistral-7b-instruct-v0.1',
      // CodeLlama
      'meta/codellama-34b-instruct',
      'meta/codellama-13b-instruct'
    ];

    const results = [];

    for (const modelName of modelsToTest) {
      try {
        const response = await fetch(`https://api.replicate.com/v1/models/${modelName}`, {
          headers: {
            'Authorization': `Token ${apiToken}`,
          }
        });

        if (response.ok) {
          const model = await response.json();
          results.push({
            name: modelName,
            status: 'available',
            latestVersion: model.latest_version?.id || 'unknown',
            description: model.description || ''
          });
        } else {
          results.push({
            name: modelName,
            status: 'unavailable',
            error: response.status
          });
        }
      } catch (error) {
        results.push({
          name: modelName,
          status: 'error',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    return NextResponse.json({
      message: 'Model availability check',
      results,
      currentModel: process.env.REPLICATE_MODEL_VERSION
    });

  } catch (error) {
    console.error('Model check error:', error);
    return NextResponse.json({ 
      error: 'Failed to check models',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}