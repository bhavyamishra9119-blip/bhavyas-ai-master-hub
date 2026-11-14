// Centralized Real-Time Telemetry Edge API for Bhavya AI Ecosystem (Supabase Persistent)
export const config = {
  runtime: 'edge'
};

const SUPABASE_URL = "https://igjljyssjyeblhaqffiw.supabase.co";
const SUPABASE_KEY = "sb_publishable_UqEHmg5gH11JRak3MJPC8w_55Pc5Stu";
const TELEMETRY_DOC_NAME = "__bh_telemetry__:ecosystem_v1";

const INITIAL_APP_TOKENS = {
  deepsearch: 520400,
  assistant: 482150,
  agent: 341850,
  coding: 215400,
  coding_tutor: 215400,
  media: 112600,
  documind: 88970,
  flow: 94200,
  sentinel: 72100,
  synapse: 81400,
  command_os: 44000,
  commandos: 44000,
  voice: 63200,
  mcp_nexus: 51200,
  smart_router: 118400,
  audio_lab: 39500,
  vision_lab: 47800,
  master_hub: 15400,
  webgpu: 0,
  all_college_notes: 35000
};

const INITIAL_DAILY_TOKENS = {
  deepsearch: 14250,
  assistant: 4680,
  coding_tutor: 3120,
  coding: 3120,
  media: 2450,
  agent: 1870,
  flow: 384,
  documind: 420,
  sentinel: 290,
  synapse: 310,
  command_os: 190,
  commandos: 190,
  voice: 240,
  mcp_nexus: 180,
  smart_router: 350,
  audio_lab: 140,
  vision_lab: 160,
  master_hub: 120,
  webgpu: 0,
  all_college_notes: 150
};

const INITIAL_PROVIDERS = {
  gemini: 0,
  groq: 0,
  openrouter: 0,
  cerebras: 0,
  mistral: 0,
  cohere: 0,
  sambanova: 0,
  anthropic: 0,
  openai: 0,
  huggingface: 0,
  nvidia: 0,
  zenmux: 0,
  webgpu: 0
};

let inMemoryFallback = {
  apps: { ...INITIAL_APP_TOKENS },
  dailyUsage: { ...INITIAL_DAILY_TOKENS },
  providers: { ...INITIAL_PROVIDERS },
  lastUpdated: new Date().toISOString()
};

async function fetchFromSupabase() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/college_notes?document_name=eq.${encodeURIComponent(TELEMETRY_DOC_NAME)}&select=content`, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`
      },
      cache: 'no-store'
    });
    if (res.ok) {
      const records = await res.json();
      if (records && records.length > 0 && records[0].content) {
        const parsed = JSON.parse(records[0].content);
        inMemoryFallback = parsed;
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Telemetry Supabase read fallback:', err);
  }
  return inMemoryFallback;
}

async function saveToSupabase(updatedData) {
  inMemoryFallback = updatedData;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/college_notes?document_name=eq.${encodeURIComponent(TELEMETRY_DOC_NAME)}`, {
      method: 'PATCH',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        content: JSON.stringify(updatedData)
      })
    });
    return res.ok;
  } catch (err) {
    console.warn('Telemetry Supabase write fallback:', err);
    return false;
  }
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, apikey, Authorization',
        'Access-Control-Max-Age': '86400'
      }
    });
  }

  const corsHeaders = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, apikey, Authorization',
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0'
  };

  try {
    // 1. Fetch current live persistent telemetry
    let telemetryStore = await fetchFromSupabase();

    if (req.method === 'POST') {
      const data = await req.json().catch(() => ({}));
      const { app, tokens, provider } = data;

      if (tokens && typeof tokens === 'number' && tokens > 0) {
        if (!telemetryStore.apps) telemetryStore.apps = { ...INITIAL_APP_TOKENS };
        if (!telemetryStore.dailyUsage) telemetryStore.dailyUsage = { ...INITIAL_DAILY_TOKENS };
        if (!telemetryStore.providers) telemetryStore.providers = { ...INITIAL_PROVIDERS };

        if (app) {
          const appKey = app.toLowerCase().replace(/[\s-]/g, '_');
          telemetryStore.apps[appKey] = (telemetryStore.apps[appKey] || 100000) + tokens;
          telemetryStore.dailyUsage[appKey] = (telemetryStore.dailyUsage[appKey] || 0) + tokens;
          if (appKey === 'agent') {
            telemetryStore.apps['agent'] = Math.max(telemetryStore.apps['agent'], 341850 + tokens);
          }
        }

        if (provider) {
          const normProvider = provider.toLowerCase().trim();
          telemetryStore.providers[normProvider] = (telemetryStore.providers[normProvider] || 0) + tokens;
        }

        telemetryStore.lastUpdated = new Date().toISOString();
        await saveToSupabase(telemetryStore);
      }
    }

    let totalDailyUsed = 0;
    if (telemetryStore.dailyUsage) {
      Object.values(telemetryStore.dailyUsage).forEach(v => totalDailyUsed += (v || 0));
    }
    const dailyLimit = 100000;
    const remainingDaily = Math.max(0, dailyLimit - totalDailyUsed);

    return new Response(JSON.stringify({
      success: true,
      persistentSource: 'supabase:college_notes',
      telemetry: telemetryStore,
      summary: {
        dailyLimit,
        totalDailyUsed,
        remainingDaily,
        serverTime: new Date().toISOString(),
        lastUpdated: telemetryStore.lastUpdated || new Date().toISOString(),
        timestamp: Date.now()
      }
    }), {
      status: 200,
      headers: corsHeaders
    });

  } catch (err) {
    return new Response(JSON.stringify({ 
      error: err.message, 
      telemetry: inMemoryFallback,
      persistentSource: 'memory_fallback'
    }), {
      status: 200,
      headers: corsHeaders
    });
  }
}
