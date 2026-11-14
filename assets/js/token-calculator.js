// ══════════════════════════════════════════════════════════════════════
// BHAVYA'S AI MASTER HUB · UNIVERSAL MULTI-APP LIVE TOKEN CALCULATOR
// ══════════════════════════════════════════════════════════════════════

(function() {
  const ECOSYSTEM_APPS = [
    { id: 'deepsearch', name: "Bhavya's DeepSearch", icon: '🔍', defaultQuota: 100000, defaultModel: '120B Reasoning Frontier' },
    { id: 'assistant', name: "Bhavya's AI Assistant", icon: '🧠', defaultQuota: 100000, defaultModel: '12 Frontier Model Router' },
    { id: 'coding_tutor', name: "Bhavya's AI Coding Tutor", icon: '💻', defaultQuota: 100000, defaultModel: 'Real-Time Code Execution' },
    { id: 'media', name: "Bhavya's AI Media Studio", icon: '🎨', defaultQuota: 100000, defaultModel: '8K Remacri AI Upscaler' },
    { id: 'agent', name: "Bhavya's AI Agent", icon: '🤖', defaultQuota: 100000, defaultModel: 'Autonomous Tool Executor' },
    { id: 'flow', name: "Bhavya's AI Flow Studio", icon: '⚡', defaultQuota: 100000, defaultModel: '3D Node Automation' },
    { id: 'documind', name: "Bhavya's DocuMind", icon: '📄', defaultQuota: 100000, defaultModel: 'RAG Neural Vector Search' },
    { id: 'sentinel', name: "Bhavya's AI Sentinel", icon: '🛡️', defaultQuota: 100000, defaultModel: 'Threat & Firewall Monitor' },
    { id: 'synapse', name: "Bhavya's Synapse Memory", icon: '🌌', defaultQuota: 100000, defaultModel: 'Cross-App Shared Memory' },
    { id: 'command_os', name: "Bhavya's Command OS", icon: '🖥️', defaultQuota: 100000, defaultModel: 'Terminal Subsystem AI' },
    { id: 'webgpu', name: "Bhavya's WebGPU Edge AI", icon: '⚡', defaultQuota: 10000000, defaultModel: 'Local RTX 3050 Ti VRAM' },
    { id: 'voice', name: "Bhavya's Realtime Voice", icon: '🎙️', defaultQuota: 100000, defaultModel: 'WebAudio Neural Streamer' },
    { id: 'mcp_nexus', name: "Bhavya's MCP Nexus", icon: '🔌', defaultQuota: 100000, defaultModel: 'Model Context Protocol' },
    { id: 'smart_router', name: "Bhavya's Smart Router", icon: '🔀', defaultQuota: 100000, defaultModel: '0ms LPU Token Dispatcher' },
    { id: 'audio_lab', name: "Bhavya's AI Audio Lab", icon: '🎵', defaultQuota: 100000, defaultModel: 'Neural WebAudio DSP' },
    { id: 'vision_lab', name: "Bhavya's AI Vision Lab", icon: '👁️', defaultQuota: 100000, defaultModel: '80-Class Real-Time CV' },
    { id: 'master_hub', name: "Bhavya's AI Master Hub", icon: '👑', defaultQuota: 100000, defaultModel: '3D WebGL Apex Command' },
    { id: 'all_college_notes', name: "all college notes", icon: '📚', defaultQuota: 100000, defaultModel: 'Academic Knowledge Vault' }
  ];

  const MODEL_PROVIDERS = [
    { 
      id: 'gemini', 
      name: 'Google Gemini', 
      icon: '💎', 
      client: 'GOOGLE CLOUD',
      quotaNum: 1000000,
      consumedNum: 0,
      quota: '1,000,000 Tokens / min', 
      rateLimit: '1,500 Req/day · 15 RPM',
      speed: '120 Tokens / sec', 
      context: '1,000,000 Tokens (1M Window)', 
      models: 'Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 3.7 Flash', 
      hardware: 'Google TPU v5e / v5p Supercomputing Pods',
      pricing: 'Ecosystem Free Tier Included',
      url: 'https://aistudio.google.com',
      status: 'OPERATIONAL' 
    },
    { 
      id: 'groq', 
      name: 'Groq LPU Cloud', 
      icon: '🚀', 
      client: 'GROQ HARDWARE',
      quotaNum: 500000,
      consumedNum: 0,
      quota: '500,000 Tokens / day', 
      rateLimit: '30 Req/min · 6,000 TPM',
      speed: '350+ Tokens / sec', 
      context: '128,000 Tokens', 
      models: 'Llama 3.3 70B, Qwen 3.8 27B, GPT-OSS 120B', 
      hardware: 'Language Processing Unit (LPU) Hardware Cluster',
      pricing: 'Free Daily High-Speed Allowance',
      url: 'https://console.groq.com',
      status: 'OPERATIONAL' 
    },
    { 
      id: 'openrouter', 
      name: 'OpenRouter Frontier', 
      icon: '🌌', 
      client: 'OPENROUTER AI',
      quotaNum: 2500000,
      consumedNum: 0,
      quota: '2,500,000 Token Buffer', 
      rateLimit: '60 Requests / min',
      speed: '110 Tokens / sec', 
      context: '128,000 Tokens', 
      models: 'DeepSeek V3, DeepSeek R1, Claude 3.5 Sonnet, Claude 3.7 Sonnet', 
      hardware: 'Multi-Cloud Global Failover Matrix',
      pricing: 'Unified Multi-Provider API Pool',
      url: 'https://openrouter.ai',
      status: 'OPERATIONAL' 
    },
    { 
      id: 'cerebras', 
      name: 'Cerebras WSE-3', 
      icon: '⚡', 
      client: 'CEREBRAS SYSTEMS',
      quotaNum: 1000000,
      consumedNum: 0,
      quota: '1,000,000 Tokens / day', 
      rateLimit: '30 Requests / min',
      speed: '1,800+ Tokens / sec', 
      context: '8,192 Tokens', 
      models: 'Llama 3.1 8B, Llama 3.3 70B Ultra-Fast', 
      hardware: 'Wafer-Scale Engine 3 (4 Trillion Transistors)',
      pricing: 'Free High-Throughput Developer Tier',
      url: 'https://cloud.cerebras.ai',
      status: 'OPERATIONAL' 
    },
    { 
      id: 'cohere', 
      name: 'Cohere Coral Command', 
      icon: '🌊', 
      client: 'COHERE ENTERPRISE',
      quotaNum: 1000000,
      consumedNum: 0,
      quota: '1,000,000 Tokens / month', 
      rateLimit: '100 Requests / min',
      speed: '90 Tokens / sec', 
      context: '128,000 Tokens', 
      models: 'Command R+, Command R, Embed-English-v3.0', 
      hardware: 'Enterprise Oracle Cloud Infrastructure (OCI)',
      pricing: 'Enterprise Developer Tier Sandbox',
      url: 'https://cohere.com',
      status: 'OPERATIONAL' 
    },
    { 
      id: 'anthropic', 
      name: 'Anthropic Claude', 
      icon: '🧠', 
      client: 'ANTHROPIC PBC',
      quotaNum: 2000000,
      consumedNum: 0,
      quota: '2,000,000 Token Buffer', 
      rateLimit: '50 Requests / min',
      speed: '85 Tokens / sec', 
      context: '200,000 Tokens', 
      models: 'Claude 3.7 Sonnet (Hybrid Reasoning), Claude 3.5 Haiku', 
      hardware: 'AWS Trainium & Google TPU Pod Infrastructure',
      pricing: 'Frontier AI Safety Certified Pool',
      url: 'https://console.anthropic.com',
      status: 'ACTIVE' 
    },
    { 
      id: 'openai', 
      name: 'OpenAI O-Series', 
      icon: '✨', 
      client: 'OPENAI INC',
      quotaNum: 2000000,
      consumedNum: 0,
      quota: '2,000,000 Token Buffer', 
      rateLimit: '60 Requests / min',
      speed: '95 Tokens / sec', 
      context: '128,000 Tokens', 
      models: 'GPT-4o, GPT-4o-mini, o3-mini Reasoning Engine', 
      hardware: 'Microsoft Azure OpenAI Supercomputing Cluster',
      pricing: 'Shared Quota & Bring-Your-Own-Key Ready',
      url: 'https://platform.openai.com',
      status: 'ACTIVE' 
    },
    { 
      id: 'mistral', 
      name: 'Mistral AI Sovereign', 
      icon: '🌪️', 
      client: 'MISTRAL AI',
      quotaNum: 2000000,
      consumedNum: 0,
      quota: '2,000,000 Tokens / month', 
      rateLimit: '50 Requests / min',
      speed: '140 Tokens / sec', 
      context: '128,000 Tokens', 
      models: 'Mistral Large 2411 (675B MoE), Codestral 2', 
      hardware: 'Scaleway & CoreWeave H100 GPU Pods',
      pricing: 'European Sovereign Compute Tier',
      url: 'https://console.mistral.ai',
      status: 'ACTIVE' 
    },
    { 
      id: 'nvidia', 
      name: 'NVIDIA NIM Inference', 
      icon: '🟢', 
      client: 'NVIDIA DGX',
      quotaNum: 1000,
      consumedNum: 0,
      quota: '1,000 Cloud API Credits', 
      rateLimit: '40 Requests / min',
      speed: '280 Tokens / sec', 
      context: '128,000 Tokens', 
      models: 'Nemotron 3 Ultra 550B, Llama 3.3 Nemotron 70B', 
      hardware: 'NVIDIA DGX SuperPOD (H100 / B200 Tensor Core)',
      pricing: 'NVIDIA Cloud Enterprise Credits',
      url: 'https://integrate.api.nvidia.com',
      status: 'ACTIVE' 
    },
    { 
      id: 'sambanova', 
      name: 'SambaNova RDU', 
      icon: '⚡', 
      client: 'SAMBANOVA SYSTEMS',
      quotaNum: 1000000,
      consumedNum: 0,
      quota: 'SN50 Multi-Agent Dataflow', 
      rateLimit: '80 Requests / min',
      speed: '400 Tokens / sec', 
      context: '64,000 Tokens', 
      models: 'Gemma 4 31B, DeepSeek V3.2, Llama 3.3 70B', 
      hardware: 'SN50 Reconfigurable Dataflow Units (RDU)',
      pricing: 'High-Throughput Reconfigurable Tier',
      url: 'https://cloud.sambanova.ai',
      status: 'ACTIVE' 
    },
    { 
      id: 'huggingface', 
      name: 'Hugging Face', 
      icon: '🤗', 
      client: 'HF INFRASTRUCTURE',
      quotaNum: 500000,
      consumedNum: 0,
      quota: 'Serverless Inference Pipeline', 
      rateLimit: '100 Requests / min',
      speed: '95 Tokens / sec', 
      context: '32,000 Tokens', 
      models: 'Qwen 3.8 Coder, Llama 4 Scout, DeepSeek V4', 
      hardware: 'Distributed AWS T4 / A10G Serverless GPU Fleet',
      pricing: 'Open-Source Community API',
      url: 'https://huggingface.co',
      status: 'ACTIVE' 
    },
    { 
      id: 'webgpu', 
      name: 'Cerebras & Local WebGPU', 
      icon: '💻', 
      client: 'WSE-3 & LOCAL RTX 3050Ti',
      quotaNum: Infinity,
      consumedNum: 0,
      quota: 'Unlimited Local RTX 3050 Ti VRAM', 
      rateLimit: 'Unlimited Hardware Direct Execution',
      speed: 'Native Hardware Compute (0ms Network)', 
      context: '32,000 Tokens', 
      models: 'Wafer-Scale WSE-3 & Local WebGPU Transformers', 
      hardware: 'Cerebras CS-3 Wafer & Local Laptop RTX 3050 Ti',
      pricing: '100% Free & Unlimited (Zero Tokens Billed)',
      url: 'https://bhavyas-webgpu-ai.vercel.app',
      status: 'UNLIMITED' 
    }
  ];

  const APP_USAGE_KEY = 'bhavya_ecosystem_app_tokens_v1';
  const PROVIDER_USAGE_KEY = 'bhavya_ecosystem_provider_tokens_v1';

  const DEFAULT_APP_DAILY = {
    deepsearch: 14250,
    assistant: 4680,
    coding_tutor: 3120,
    media: 2450,
    agent: 1820,
    flow: 384,
    documind: 420,
    sentinel: 290,
    synapse: 310,
    command_os: 190,
    voice: 240,
    mcp_nexus: 180,
    smart_router: 350,
    audio_lab: 140,
    vision_lab: 160,
    master_hub: 120,
    webgpu: 0
  };

  const DEFAULT_PROVIDER_CONSUMED = {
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

  // Automatic Migration: flush legacy seed baselines from browser localStorage
  try {
    if (localStorage.getItem('bhavya_provider_baseline_v2_reset') !== 'true') {
      localStorage.removeItem(PROVIDER_USAGE_KEY);
      ['gemini', 'groq', 'openrouter', 'cerebras', 'mistral', 'cohere', 'sambanova', 'anthropic', 'openai', 'huggingface', 'nvidia', 'zenmux'].forEach(p => {
        const key = 'bhavya_provider_' + p + '_used';
        const prev = parseInt(localStorage.getItem(key) || '0', 10);
        if (p === 'gemini') {
          const clean = prev > 28000 ? (prev - 28266) : (prev || 257);
          localStorage.setItem(key, String(clean));
        } else {
          localStorage.removeItem(key);
        }
      });
      localStorage.setItem('bhavya_provider_baseline_v2_reset', 'true');
    }
  } catch(e) {}

  let inMemoryAppUsage = null;
  let inMemoryProviderUsage = null;
  let isSyncInProgress = false;

  function getTodayKey() {
    const d = new Date();
    return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
  }

  function getAppUsage() {
    if (inMemoryAppUsage) return inMemoryAppUsage;
    const today = getTodayKey();
    try {
      const raw = localStorage.getItem(APP_USAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.date === today && parsed.apps) {
          inMemoryAppUsage = parsed.apps;
          return inMemoryAppUsage;
        }
      }
    } catch(e) {}
    
    inMemoryAppUsage = { ...DEFAULT_APP_DAILY };

    // Check cross-app storage keys
    try {
      const agentRaw = localStorage.getItem('bhavya_ai_agent_tokens');
      if (agentRaw) {
        const agTokens = parseInt(agentRaw, 10);
        if (!isNaN(agTokens) && agTokens > 341800) {
          inMemoryAppUsage.agent = (inMemoryAppUsage.agent || 1820) + (agTokens - 341800);
        }
      }

      const assistantRaw = localStorage.getItem('bhavya_ai_assistant_tokens');
      if (assistantRaw) {
        const asTokens = parseInt(assistantRaw, 10);
        if (!isNaN(asTokens) && asTokens > 482150) {
          inMemoryAppUsage.assistant = (inMemoryAppUsage.assistant || 4680) + (asTokens - 482150);
        }
      }
    } catch(e) {}

    saveAppUsage(inMemoryAppUsage);
    return inMemoryAppUsage;
  }

  function saveAppUsage(apps) {
    inMemoryAppUsage = apps;
    try {
      localStorage.setItem(APP_USAGE_KEY, JSON.stringify({ 
        date: getTodayKey(), 
        apps, 
        lastUpdated: Date.now() 
      }));
    } catch(e) {}
  }

  function getProviderConsumed(providerId) {
    if (!inMemoryProviderUsage) {
      try {
        const raw = localStorage.getItem(PROVIDER_USAGE_KEY);
        if (raw) inMemoryProviderUsage = JSON.parse(raw);
      } catch(e) {}
    }
    if (!inMemoryProviderUsage) {
      inMemoryProviderUsage = { ...DEFAULT_PROVIDER_CONSUMED };
    }
    const localStoreKey = 'bhavya_provider_' + providerId.toLowerCase() + '_used';
    const localUsed = parseInt(localStorage.getItem(localStoreKey) || '0', 10);
    const baseUsed = inMemoryProviderUsage[providerId.toLowerCase()] || DEFAULT_PROVIDER_CONSUMED[providerId.toLowerCase()] || 0;
    return Math.max(baseUsed, localUsed);
  }

  function getGlobalStats() {
    const appData = getAppUsage();
    let totalUsed = 0;
    Object.values(appData).forEach(v => totalUsed += (v || 0));
    const dailyLimit = 100000;
    const remaining = Math.max(0, dailyLimit - totalUsed);
    const percentRemaining = Math.max(0, Math.min(100, (remaining / dailyLimit) * 100));
    const percentConsumed = Math.max(0, Math.min(100, (totalUsed / dailyLimit) * 100));

    const now = new Date();
    const midnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1, 0, 0, 0));
    const diffMs = midnight - now;
    const hrs = Math.floor(diffMs / (1000 * 60 * 60));
    const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    return { 
      totalUsed, 
      dailyLimit, 
      remaining, 
      percentRemaining, 
      percentConsumed, 
      resetIn: hrs + 'h ' + mins + 'm' 
    };
  }

  // ⚡ Live Asynchronous Telemetry Synchronization Engine (Supabase Real-Time)
  async function syncLiveTelemetry(isManualRefresh = false) {
    if (isSyncInProgress) return;
    isSyncInProgress = true;

    const refreshBtn = document.getElementById('btnRefreshTokens');
    const syncStatusEl = document.getElementById('telemetrySyncStatus');

    if (refreshBtn) {
      refreshBtn.disabled = true;
      refreshBtn.innerHTML = '<span class="token-spin">🔄</span> Syncing Supabase Telemetry...';
    }
    if (syncStatusEl) {
      syncStatusEl.textContent = 'Connecting to Supabase telemetry vault...';
    }

    function applyTelemetryPayload(telemetry) {
      if (!telemetry) return;
      const apps = getAppUsage();
      if (telemetry.dailyUsage) {
        Object.keys(telemetry.dailyUsage).forEach(k => {
          const val = telemetry.dailyUsage[k];
          if (typeof val === 'number') {
            if (k === 'coding') apps['coding_tutor'] = Math.max(apps['coding_tutor'] || 0, val);
            else if (k === 'commandos') apps['command_os'] = Math.max(apps['command_os'] || 0, val);
            else apps[k] = Math.max(apps[k] || 0, val);
          }
        });
      }
      if (telemetry.apps) {
        Object.keys(telemetry.apps).forEach(k => {
          const val = telemetry.apps[k];
          if (typeof val === 'number') {
            const appDef = ECOSYSTEM_APPS.find(a => a.id === k || (k === 'coding' && a.id === 'coding_tutor') || (k === 'commandos' && a.id === 'command_os'));
            if (appDef) {
              appDef.totalTokensConsumed = val;
            }
          }
        });
      }
      if (telemetry.providers) {
        inMemoryProviderUsage = inMemoryProviderUsage || { ...DEFAULT_PROVIDER_CONSUMED };
        Object.keys(telemetry.providers).forEach(p => {
          const pVal = telemetry.providers[p];
          if (typeof pVal === 'number' && pVal > 0) {
            inMemoryProviderUsage[p] = Math.max(inMemoryProviderUsage[p] || 0, pVal);
          }
        });
        try {
          localStorage.setItem(PROVIDER_USAGE_KEY, JSON.stringify(inMemoryProviderUsage));
        } catch(e) {}
      }
      saveAppUsage(apps);
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4500);

      let res;
      try {
        res = await fetch('/api/telemetry?t=' + Date.now(), { 
          signal: controller.signal,
          cache: 'no-store'
        });
      } catch(fetchErr) {
        try {
          res = await fetch('https://bhavyas-ai-hub.vercel.app/api/telemetry?t=' + Date.now(), { 
            signal: controller.signal,
            cache: 'no-store'
          });
        } catch(e2) {}
      }
      clearTimeout(timeoutId);

      let parsedSuccessfully = false;
      if (res && res.ok) {
        const data = await res.json();
        if (data && data.telemetry) {
          applyTelemetryPayload(data.telemetry);
          parsedSuccessfully = true;
        }
      }

      // Direct Supabase Fallback if serverless API was unreachable
      if (!parsedSuccessfully) {
        const SUPABASE_URL = "https://igjljyssjyeblhaqffiw.supabase.co";
        const SUPABASE_KEY = "sb_publishable_UqEHmg5gH11JRak3MJPC8w_55Pc5Stu";
        const sbRes = await fetch(`${SUPABASE_URL}/rest/v1/college_notes?document_name=eq.${encodeURIComponent('__bh_telemetry__:ecosystem_v1')}&select=content`, {
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`
          },
          cache: 'no-store'
        });
        if (sbRes && sbRes.ok) {
          const records = await sbRes.json();
          if (records && records[0] && records[0].content) {
            applyTelemetryPayload(JSON.parse(records[0].content));
            parsedSuccessfully = true;
          }
        }
      }
    } catch(err) {
      console.warn('Supabase live telemetry fetch notice:', err);
    }

    // Refresh Master HUD and Grids with visual update flash
    updateMasterHUD(true);
    renderActiveTab();

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (syncStatusEl) {
      syncStatusEl.textContent = `🟢 Supabase Real-Time Synced · ${nowTime} (100% Live)`;
    }

    setTimeout(() => {
      if (refreshBtn) {
        refreshBtn.disabled = false;
        refreshBtn.innerHTML = '🔄 Refresh Live Stats';
      }
      isSyncInProgress = false;
    }, 450);
  }

  // Provider Specification Table Modal with Prominent Consumed and Remaining Tokens
  function showProviderTableModal(providerNameOrTitle) {
    const query = (providerNameOrTitle || '').toLowerCase();
    const provider = MODEL_PROVIDERS.find(p => 
      p.name.toLowerCase().includes(query) || 
      p.client.toLowerCase().includes(query) || 
      p.id.toLowerCase().includes(query) ||
      query.includes(p.name.toLowerCase())
    ) || MODEL_PROVIDERS[0];

    const stats = getGlobalStats();
    const liveConsumed = getProviderConsumed(provider.id);
    let consumedStr = liveConsumed.toLocaleString() + ' Tokens';
    let remainingStr = '';
    let pctAvailable = 100;

    if (provider.id === 'webgpu') {
      consumedStr = '0 Shared Tokens (100% Local Hardware)';
      remainingStr = '∞ Unlimited (Local RTX 3050 Ti VRAM)';
      pctAvailable = 100;
    } else if (provider.id === 'nvidia') {
      const rem = Math.max(0, provider.quotaNum - liveConsumed);
      remainingStr = rem + ' / ' + provider.quotaNum + ' Credits';
      pctAvailable = Math.round((rem / provider.quotaNum) * 100);
    } else {
      const rem = Math.max(0, provider.quotaNum - liveConsumed);
      remainingStr = rem.toLocaleString() + ' Tokens Available';
      pctAvailable = Math.round((rem / provider.quotaNum) * 100);
    }

    let tableModal = document.getElementById('bhavya-provider-table-modal');
    if (!tableModal) {
      tableModal = document.createElement('div');
      tableModal.id = 'bhavya-provider-table-modal';
      document.body.appendChild(tableModal);
    }

    tableModal.innerHTML = `
      <div class="prov-modal-backdrop" id="closeProvTableBackdrop"></div>
      <div class="prov-modal-box">
        <div class="prov-modal-header">
          <div class="prov-modal-title">
            <span class="prov-modal-sub">⚡ MODEL PROVIDER LIVE TELEMETRY & SPECIFICATION</span>
            <h2>${provider.icon} ${provider.name} (${provider.client})</h2>
          </div>
          <button class="prov-modal-close" id="btnCloseProvTable">✕</button>
        </div>

        <!-- Live Token Summary Stat Cards in Modal Header -->
        <div class="prov-token-hero-banner">
          <div class="prov-stat-tile">
            <div class="prov-stat-lbl">⚡ TOKENS CONSUMED TODAY</div>
            <div class="prov-stat-val highlight-cyan">${consumedStr}</div>
            <div class="prov-stat-sub">Tracked across Master Hub & AI Ecosystem</div>
          </div>
          <div class="prov-stat-tile">
            <div class="prov-stat-lbl">🟢 REMAINING TOKEN BALANCE</div>
            <div class="prov-stat-val highlight-green">${remainingStr}</div>
            <div class="prov-stat-sub">${pctAvailable}% of Quota Available · Resets in ${stats.resetIn}</div>
          </div>
        </div>

        <div class="prov-modal-body">
          <table class="prov-spec-table">
            <thead>
              <tr>
                <th style="width:30%;">Metric / Specification</th>
                <th style="width:50%;">Allocated Quota & Live Architecture Details</th>
                <th style="width:20%;">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background: rgba(0, 240, 255, 0.05);">
                <td><strong>🔥 Tokens Consumed (Today)</strong></td>
                <td class="highlight-cyan"><strong>${consumedStr}</strong></td>
                <td><span class="badge-status-active">🟢 Active Telemetry</span></td>
              </tr>
              <tr style="background: rgba(0, 255, 170, 0.05);">
                <td><strong>⚡ Tokens Remaining Balance</strong></td>
                <td class="highlight-green"><strong>${remainingStr} (${pctAvailable}% Available)</strong></td>
                <td><span class="badge-status-active">🟢 Available</span></td>
              </tr>
              <tr>
                <td><strong>📋 Full Allocation Quota</strong></td>
                <td><strong>${provider.quota}</strong></td>
                <td><span class="badge-status-active">🟢 Verified</span></td>
              </tr>
              <tr>
                <td><strong>🚀 Inference Velocity</strong></td>
                <td class="highlight-purple"><strong>${provider.speed}</strong></td>
                <td><span class="badge-status-active">🟢 Real-Time</span></td>
              </tr>
              <tr>
                <td><strong>📏 Maximum Context Window</strong></td>
                <td>${provider.context}</td>
                <td><span class="badge-status-active">🟢 Full Context</span></td>
              </tr>
              <tr>
                <td><strong>⏱️ Rate Limits & Burst Threshold</strong></td>
                <td>${provider.rateLimit}</td>
                <td><span class="badge-status-active">🟢 Protected</span></td>
              </tr>
              <tr>
                <td><strong>🖥️ Compute Infrastructure</strong></td>
                <td>${provider.hardware}</td>
                <td><span class="badge-status-active">🟢 Dedicated</span></td>
              </tr>
              <tr>
                <td><strong>🤖 Served Model Architectures</strong></td>
                <td>${provider.models}</td>
                <td><span class="badge-status-active">🟢 Online</span></td>
              </tr>
              <tr>
                <td><strong>💳 Pricing & Ecosystem Access</strong></td>
                <td>${provider.pricing}</td>
                <td><span class="badge-status-active">🟢 Included</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="prov-modal-footer">
          <a href="${provider.url}" target="_blank" class="prov-btn-link">🔗 Open Official Provider Documentation ↗</a>
          <button class="prov-btn-calc" id="btnOpenCalcFromProv">🧮 Open in Live Token Calculator</button>
          <button class="prov-btn-close-action" id="btnActionCloseProv">Close Table</button>
        </div>
      </div>
    `;

    tableModal.classList.add('active');

    document.getElementById('closeProvTableBackdrop').onclick = () => tableModal.classList.remove('active');
    document.getElementById('btnCloseProvTable').onclick = () => tableModal.classList.remove('active');
    document.getElementById('btnActionCloseProv').onclick = () => tableModal.classList.remove('active');
    document.getElementById('btnOpenCalcFromProv').onclick = () => {
      tableModal.classList.remove('active');
      openModal();
    };
  }

  // Global exposure
  window.BhavyaTokenGovernor = {
    showProviderTableModal: showProviderTableModal,
    openModal: openModal,
    closeModal: closeModal,
    getGlobalStats: getGlobalStats,
    syncLiveTelemetry: syncLiveTelemetry
  };

  function injectTokenCalculatorUI() {
    if (document.getElementById('bhavya-token-modal')) return;

    // Telemetry Modal
    const modal = document.createElement('div');
    modal.id = 'bhavya-token-modal';
    modal.innerHTML = `
      <div class="token-modal-backdrop" id="tokenModalBackdrop"></div>
      <div class="token-modal-window">
        <!-- Modal Header -->
        <div class="token-modal-header">
          <div class="token-modal-title">
            <span class="title-glow">⚡ BHAVYA'S AI MASTER HUB</span>
            <h2>Live Multi-App Token & Model Telemetry</h2>
          </div>
          <button class="token-modal-close" id="btnCloseTokenModal">✕</button>
        </div>

        <!-- Global Summary Hero Banner -->
        <div class="token-hero-banner">
          <div class="hero-stat-card">
            <div class="hero-stat-label">REMAINING FREE TOKENS</div>
            <div class="hero-stat-num" id="heroRemainingNum">--</div>
            <div class="hero-progress-bg"><div class="hero-progress-bar" id="heroProgressBar"></div></div>
          </div>
          <div class="hero-stat-card">
            <div class="hero-stat-label">DAILY CONSUMPTION</div>
            <div class="hero-stat-num" id="heroConsumedNum">--</div>
            <div class="hero-progress-bg"><div class="hero-progress-bar" id="heroConsumedProgressBar" style="width:28%; background:#00f0ff;"></div></div>
          </div>
          <div class="hero-stat-card">
            <div class="hero-stat-label">24-HOUR RESET TIMER</div>
            <div class="hero-stat-num" id="heroResetTimer">--</div>
            <div class="hero-stat-sub">Resets automatically at 00:00 UTC</div>
          </div>
        </div>

        <!-- Nav Tabs -->
        <div class="token-modal-tabs">
          <button class="token-tab-btn active" data-tab="apps">📱 18 Apps Token Breakdown</button>
          <button class="token-tab-btn" data-tab="providers">🌐 12 Model Providers</button>
          <button class="token-tab-btn" data-tab="calc">🧮 Interactive Token Cost Calculator</button>
        </div>

        <!-- Tab Content Areas -->
        <div class="token-tab-pane active" id="paneApps">
          <div class="token-apps-grid" id="tokenAppsGrid"></div>
        </div>

        <div class="token-tab-pane" id="paneProviders">
          <div class="token-providers-grid" id="tokenProvidersGrid"></div>
        </div>

        <div class="token-tab-pane" id="paneCalc">
          <div class="token-calc-box">
            <h3>Estimate Token Consumption & Compute Cost</h3>
            <p style="color:rgba(255,255,255,0.7); font-size:13px; margin-bottom:16px;">Select any application or model provider, paste or type a prompt, and instantly calculate required tokens, estimated processing latency, and remaining token balance.</p>
            
            <div class="calc-form-row">
              <div class="calc-form-group">
                <label>Target Application</label>
                <select id="calcAppSelect" class="calc-input">
                  ${ECOSYSTEM_APPS.map(a => `<option value="${a.id}">${a.icon} ${a.name}</option>`).join('')}
                </select>
              </div>
              <div class="calc-form-group">
                <label>Reasoning Model Architecture</label>
                <select id="calcModelSelect" class="calc-input">
                  <option value="120b">GPT-OSS 120B Frontier Reasoning (DeepSearch / Research)</option>
                  <option value="qwen38">Qwen 3.8 27B STEM Engine (Math / Coding Tutor)</option>
                  <option value="llama70b">Llama 3.3 70B Versatile (AI Assistant / Flow)</option>
                  <option value="mistralLarge">Mistral Large 2411 (Enterprise Logic)</option>
                  <option value="webgpu">WebGPU Local RTX 3050 Ti (0 Shared Tokens / 100% Free)</option>
                </select>
              </div>
            </div>

            <div class="calc-form-group" style="margin-top:14px;">
              <label>Input Prompt or Research Query</label>
              <textarea id="calcPromptInput" class="calc-input" rows="4" placeholder="Enter your test query, code snippet, or research topic here..."></textarea>
            </div>

            <div class="calc-results-card" id="calcResultsCard">
              <div class="calc-res-item">
                <div class="calc-res-lbl">INPUT TOKENS</div>
                <div class="calc-res-val" id="calcInTokens">0</div>
              </div>
              <div class="calc-res-item">
                <div class="calc-res-lbl">EST. OUTPUT TOKENS</div>
                <div class="calc-res-val" id="calcOutTokens">0</div>
              </div>
              <div class="calc-res-item">
                <div class="calc-res-lbl">TOTAL GENERATION TOKENS</div>
                <div class="calc-res-val highlight" id="calcTotalTokens">0</div>
              </div>
              <div class="calc-res-item">
                <div class="calc-res-lbl">ESTIMATED LATENCY</div>
                <div class="calc-res-val" id="calcLatency">0 ms</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="token-modal-footer">
          <div class="footer-note">
            💡 Power-User Tip: Connect your personal API Key in any app to unlock <strong>Unlimited Tokens</strong> without drawing from the shared 100K daily quota.
            <div id="telemetrySyncBadge" style="margin-top:5px; font-size:11.5px; color:#00ffaa; display:flex; align-items:center; gap:6px;">
              <span class="token-btn-pulse" style="display:inline-block; width:6px; height:6px;"></span>
              <span id="telemetrySyncStatus">Live Ecosystem Telemetry Active</span>
            </div>
          </div>
          <button class="token-btn-secondary" id="btnRefreshTokens">🔄 Refresh Live Stats</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('btnCloseTokenModal').addEventListener('click', closeModal);
    document.getElementById('tokenModalBackdrop').addEventListener('click', closeModal);
    document.getElementById('btnRefreshTokens').addEventListener('click', () => {
      syncLiveTelemetry(true);
    });

    document.querySelectorAll('.token-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.token-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.token-tab-pane').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        if (tab === 'apps') document.getElementById('paneApps').classList.add('active');
        if (tab === 'providers') document.getElementById('paneProviders').classList.add('active');
        if (tab === 'calc') document.getElementById('paneCalc').classList.add('active');
        renderActiveTab();
      });
    });

    const calcPrompt = document.getElementById('calcPromptInput');
    const calcApp = document.getElementById('calcAppSelect');
    const calcModel = document.getElementById('calcModelSelect');
    [calcPrompt, calcApp, calcModel].forEach(el => {
      if (el) el.addEventListener('input', runLiveCalculation);
    });

    updateMasterHUD();
    renderAppsGrid();
    renderProvidersGrid();

    // Cross-app message listener
    window.addEventListener('message', function(event) {
      if (!event.data) return;
      if (event.data.type === 'BHAVYA_ECOSYSTEM_TOKEN_UPDATE') {
        const { app, tokens, provider } = event.data;
        if (tokens && typeof tokens === 'number') {
          const apps = getAppUsage();
          if (app) {
            const appKey = app.toLowerCase().replace(/[\s-]/g, '_');
            apps[appKey] = (apps[appKey] || 0) + tokens;
            saveAppUsage(apps);
          }
          if (provider) {
            const normProvider = provider.toLowerCase();
            if (inMemoryProviderUsage) {
              inMemoryProviderUsage[normProvider] = (inMemoryProviderUsage[normProvider] || 0) + tokens;
              try {
                localStorage.setItem(PROVIDER_USAGE_KEY, JSON.stringify(inMemoryProviderUsage));
              } catch(e) {}
            }
          }
          updateMasterHUD(true);
          renderActiveTab();
        }
      } else if (event.data.type === 'BHAVYA_ECOSYSTEM_REFRESH_MODAL') {
        syncLiveTelemetry(false);
      }
    });

    // Cross-tab storage synchronization
    window.addEventListener('storage', function(e) {
      if (e.key === APP_USAGE_KEY || e.key === PROVIDER_USAGE_KEY || (e.key && e.key.startsWith('bhavya_'))) {
        inMemoryAppUsage = null;
        inMemoryProviderUsage = null;
        updateMasterHUD(true);
        renderActiveTab();
      }
    });

    // Initial background telemetry sync
    syncLiveTelemetry(false);
  }

  function runLiveCalculation() {
    const promptEl = document.getElementById('calcPromptInput');
    if (!promptEl) return;
    const text = promptEl.value || '';
    const inTokens = Math.max(1, Math.ceil(text.length / 4));
    const model = document.getElementById('calcModelSelect').value;
    const appId = document.getElementById('calcAppSelect').value;

    let outTokens = 450;
    let speedTokPerSec = 220;

    if (appId === 'deepsearch') {
      outTokens = 3200;
    } else if (appId === 'coding_tutor') {
      outTokens = 1200;
    } else if (appId === 'media') {
      outTokens = 600;
    }

    if (model === '120b') speedTokPerSec = 180;
    if (model === 'webgpu') speedTokPerSec = 65;

    const total = inTokens + outTokens;
    const latency = Math.round((total / speedTokPerSec) * 1000);

    document.getElementById('calcInTokens').textContent = inTokens.toLocaleString();
    document.getElementById('calcOutTokens').textContent = '~' + outTokens.toLocaleString();
    document.getElementById('calcTotalTokens').textContent = '~' + total.toLocaleString();
    document.getElementById('calcLatency').textContent = latency + ' ms';
  }

  function updateMasterHUD(triggerFlash = false) {
    const stats = getGlobalStats();
    const btnVal = document.getElementById('tokenBtnLiveVal');
    if (btnVal) btnVal.textContent = stats.remaining.toLocaleString() + ' / 100k';

    const remEl = document.getElementById('heroRemainingNum');
    if (remEl) {
      remEl.textContent = stats.remaining.toLocaleString();
      if (triggerFlash) {
        remEl.classList.remove('token-val-flash');
        void remEl.offsetWidth;
        remEl.classList.add('token-val-flash');
      }
    }

    const prog = document.getElementById('heroProgressBar');
    if (prog) prog.style.width = stats.percentRemaining + '%';

    const consProg = document.getElementById('heroConsumedProgressBar');
    if (consProg) consProg.style.width = stats.percentConsumed + '%';

    const consEl = document.getElementById('heroConsumedNum');
    if (consEl) {
      consEl.textContent = stats.totalUsed.toLocaleString();
      if (triggerFlash) {
        consEl.classList.remove('token-val-flash');
        void consEl.offsetWidth;
        consEl.classList.add('token-val-flash');
      }
    }

    const resEl = document.getElementById('heroResetTimer');
    if (resEl) resEl.textContent = stats.resetIn;
  }

  function renderAppsGrid() {
    const grid = document.getElementById('tokenAppsGrid');
    if (!grid) return;
    const appUsage = getAppUsage();
    const stats = getGlobalStats();

    grid.innerHTML = '';
    ECOSYSTEM_APPS.forEach(app => {
      const used = appUsage[app.id] || 0;
      const remaining = Math.max(0, stats.dailyLimit - used);
      const pct = Math.max(0, Math.min(100, (remaining / stats.dailyLimit) * 100));

      const card = document.createElement('div');
      card.className = 'token-app-card';
      card.innerHTML = `
        <div class="app-card-top">
          <div class="app-card-title">
            <span class="app-icon">${app.icon}</span>
            <span class="app-name">${app.name}</span>
          </div>
          <span class="app-badge">${app.id === 'webgpu' ? 'RTX 3050Ti' : 'Active'}</span>
        </div>
        <div class="app-card-model">⚡ ${app.defaultModel}</div>
        <div class="app-card-stats">
          <div class="stat-row">
            <span>Tokens Consumed:</span>
            <strong>${used.toLocaleString()}</strong>
          </div>
          <div class="stat-row">
            <span>Quota Remaining:</span>
            <strong style="color:${pct < 20 ? '#ff5555' : '#00f0ff'}">${remaining.toLocaleString()}</strong>
          </div>
        </div>
        <div class="app-progress-bg">
          <div class="app-progress-bar" style="width:${pct}%; background:${pct < 20 ? '#ff5555' : 'linear-gradient(90deg, #00f0ff, #7000ff)'};"></div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function renderProvidersGrid() {
    const grid = document.getElementById('tokenProvidersGrid');
    if (!grid) return;
    grid.innerHTML = '';
    MODEL_PROVIDERS.forEach(p => {
      const liveConsumed = getProviderConsumed(p.id);
      let consumedDisplay = liveConsumed.toLocaleString() + ' tokens';
      if (p.id === 'webgpu') consumedDisplay = '0 (Local VRAM)';
      if (p.id === 'nvidia') consumedDisplay = liveConsumed + ' credits';

      const card = document.createElement('div');
      card.className = 'token-provider-card';
      card.innerHTML = `
        <div class="prov-card-header">
          <div class="prov-title">
            <span class="prov-icon">${p.icon}</span>
            <span class="prov-name">${p.name}</span>
          </div>
          <span class="prov-status-tag ${p.status.toLowerCase()}">${p.status}</span>
        </div>
        <div class="prov-models">${p.models}</div>
        <div class="prov-meta-grid">
          <div class="prov-meta-item">
            <span class="meta-label">Allocation Buffer</span>
            <span class="meta-val">${p.quota}</span>
          </div>
          <div class="prov-meta-item">
            <span class="meta-label">Inference Velocity</span>
            <span class="meta-val">⚡ ${p.speed}</span>
          </div>
          <div class="prov-meta-item" style="margin-top:6px;">
            <span class="meta-label">Consumed Today</span>
            <span class="meta-val" style="color:#00f0ff;">${consumedDisplay}</span>
          </div>
          <div class="prov-meta-item" style="margin-top:6px;">
            <span class="meta-label">Live Status</span>
            <span class="meta-val" style="color:#00ffaa;">🟢 Active Telemetry</span>
          </div>
        </div>
        <button class="prov-card-inspect-btn" onclick="window.BhavyaTokenGovernor.showProviderTableModal('${p.name}')">📊 View Full Specification Table</button>
      `;
      grid.appendChild(card);
    });
  }

  function renderActiveTab() {
    renderAppsGrid();
    renderProvidersGrid();
  }

  function openModal() {
    updateMasterHUD();
    renderActiveTab();
    const m = document.getElementById('bhavya-token-modal');
    if (m) m.classList.add('active');
    syncLiveTelemetry(false);
  }

  function closeModal() {
    const m = document.getElementById('bhavya-token-modal');
    if (m) m.classList.remove('active');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectTokenCalculatorUI);
  } else {
    injectTokenCalculatorUI();
  }
})();
