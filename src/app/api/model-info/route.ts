import { NextRequest, NextResponse } from 'next/server';

// Model information database
const MODEL_INFO = {
  "02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3": {
    name: "Llama-2-70B-Chat",
    size: "70B parameters",
    speed: "Slower",
    quality: "Highest",
    description: "Most powerful model, best for complex reasoning and detailed responses",
    use_case: "Production, detailed consultations"
  },
  "f4e2de70d66816a838a89eeeb621910adffb0dd0baba3976c96980970978018d": {
    name: "Llama-2-13B-Chat", 
    size: "13B parameters",
    speed: "Medium",
    quality: "Good",
    description: "Balanced model, good quality with reasonable speed",
    use_case: "Development, general conversations"
  },
  "13c3cdee13ee059ab779f0291d29054dab00a47dad8261375654de5540165fb0": {
    name: "Llama-2-7B-Chat",
    size: "7B parameters", 
    speed: "Fastest",
    quality: "Basic",
    description: "Lightweight model, fast responses with basic quality",
    use_case: "Testing, rapid prototyping"
  }
};

export async function GET(request: NextRequest) {
  try {
    const currentModelVersion = process.env.REPLICATE_MODEL_VERSION || "02e509c789964a7ea8736978a43525956ef40397be9033abf9fd2badfe68c9e3";
    const currentModelInfo = MODEL_INFO[currentModelVersion as keyof typeof MODEL_INFO];
    
    return NextResponse.json({
      current_model: {
        version: currentModelVersion,
        ...currentModelInfo
      },
      available_models: Object.entries(MODEL_INFO).map(([version, info]) => ({
        version,
        ...info,
        is_current: version === currentModelVersion
      })),
      how_to_change: [
        "1. Edit .env.local file",
        "2. Update REPLICATE_MODEL_VERSION dengan version yang diinginkan",
        "3. Restart development server: npm run dev"
      ],
      api_token_configured: !!process.env.REPLICATE_API_TOKEN,
      recommendations: {
        for_production: "Llama-2-70B-Chat (current default)",
        for_development: "Llama-2-13B-Chat", 
        for_testing: "Llama-2-7B-Chat"
      }
    });

  } catch (error) {
    return NextResponse.json({
      error: "Failed to get model info",
      message: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 });
  }
}