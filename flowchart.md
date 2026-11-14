# 🗺️ Bhavya's AI Ecosystem — Master Flowchart & Interlinking Architecture

This document contains the master architecture flowchart and complete interlinking analysis for all 17+ applications and desktop workspaces in **Bhavya's AI Ecosystem**.

---

## 🧭 Master Interlinking Flowchart

```mermaid
flowchart TD
    %% Styling Definitions
    classDef gateway fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#fff;
    classDef core fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#fff;
    classDef labs fill:#14291f,stroke:#34d399,stroke-width:2px,color:#fff;
    classDef engines fill:#2e1065,stroke:#c084fc,stroke-width:2px,color:#fff;
    classDef shared fill:#3b0764,stroke:#f472b6,stroke-width:2px,color:#fff;
    classDef standalone fill:#1f2937,stroke:#9ca3af,stroke-width:1px,stroke-dasharray: 4 4,color:#d1d5db;

    %% Gateways
    subgraph S1["🌐 1. GATEWAYS & NAVIGATION (Interlinked)"]
        Hub["Bhavya's AI Master Hub<br/>(Central Launcher & Telemetry Portal)"]:::gateway
        Ext["Bhavya's AI Extension<br/>(Chrome / Edge Companion)"]:::gateway
    end

    %% Shared Backend
    subgraph S0["🛡️ SHARED DATA & SECURITY LAYER (Unified Connection)"]
        Supabase[("Supabase Cloud DB<br/>(Auth, college_notes, Synced Chats)")]:::shared
        VercelProxies["Vercel Production API Network<br/>(Unified Keys, AI Routing, Rate Limits)"]:::shared
    end

    %% Core Apps
    subgraph S2["🚀 2. CORE INTELLIGENCE APPS (Deeply Interlinked)"]
        Agent["Bhavya's AI Agent<br/>(275+ Specialists • Multi-Chat • Quantum HUD)"]:::core
        Assistant["Bhavya's AI Assistant<br/>(Full React Chat • Super Admin Inspector)"]:::core
        DocuMind["Bhavya's AI DocuMind<br/>(PDF & Multi-Doc RAG Intelligence)"]:::core
        DeepSearch["Bhavya's DeepSearch<br/>(Autonomous Web Scraping & Citations)"]:::core
        CodingTutor["Bhavya's AI Coding Tutor<br/>(Monaco IDE & Real-Time Code Review)"]:::core
    end

    %% Infrastructure Engines
    subgraph S3["⚙️ 3. BACKEND & AGENTIC INFRASTRUCTURE (Interlinked)"]
        Sentinel["Bhavya's AI Sentinel<br/>(Security Guardrails & Key Vault)"]:::engines
        SmartRouter["Bhavya's Smart Router<br/>(Cost/Latency Model Dispatcher)"]:::engines
        Synapse["Bhavya's Synapse Memory<br/>(Vector Store & Long-Term Recall)"]:::engines
        MCPNexus["Bhavya's MCP Nexus<br/>(Tool Protocol Server Registry)"]:::engines
        AIFlow["Bhavya's AI Flow<br/>(Visual Node Workflow Engine)"]:::engines
        WebGPU["Bhavya's WebGPU Edge AI<br/>(Client-Side Local Neural Models)"]:::engines
    end

    %% Specialized Labs
    subgraph S4["🎨 4. SPECIALIZED LABS (Launcher-Linked / Standalone-Capable)"]
        AudioLab["Bhavya's AI Audio Lab<br/>(Audio Synthesis & Spectrogram)"]:::labs
        MediaStudio["Bhavya's AI Media Studio<br/>(Generative Image & Canvas Studio)"]:::labs
        VisionLab["Bhavya's AI Vision Lab<br/>(WebRTC Camera & Real-Time OCR)"]:::labs
        RealtimeVoice["Bhavya's Realtime Voice<br/>(Low-Latency Audio WebSocket)"]:::labs
        CommandOS["Bhavya's AI Command OS<br/>(Desktop Windowing & OS Shell)"]:::labs
    end

    %% Standalone / Backups
    subgraph S5["📦 5. STANDALONE & ARCHIVES (Not Interlinked)"]
        Backup["Bhavya AI Master Hub Backup & Templates<br/>(Golden Master Templates & Offline Backup)"]:::standalone
    end

    %% Linkages & Connections
    Hub ==>|Direct App Redirection| Agent
    Hub ==>|Direct App Redirection| Assistant
    Hub ==>|Direct App Redirection| DocuMind
    Hub ==>|Direct App Redirection| DeepSearch
    Hub ==>|Direct App Redirection| CodingTutor
    Hub ==>|Direct App Redirection| AudioLab
    Hub ==>|Direct App Redirection| MediaStudio
    Hub ==>|Direct App Redirection| VisionLab
    Hub ==>|Direct App Redirection| RealtimeVoice
    Hub ==>|Direct App Redirection| CommandOS
    Hub ==>|Direct App Redirection| AIFlow
    Hub ==>|Direct App Redirection| Sentinel

    Ext -.->|Launches| Hub
    Ext -.->|Injected Sidebar| Assistant

    Agent <===>|Unified Login & Real-Time Token Sync| Supabase
    Assistant <===>|Unified Login & Cross-App Chat Sync| Supabase

    DocuMind -->|Ingests Documents into| Synapse
    Agent -->|Agent Context Memory| Synapse

    Agent -->|Specialist Tool Calls| MCPNexus
    AIFlow -->|Node Execution| MCPNexus

    Agent -->|Smart Fallback Routing| SmartRouter
    Assistant -->|Model Optimization| SmartRouter
    SmartRouter --> VercelProxies

    Sentinel -->|Crypto & Telemetry Guard| VercelProxies
    WebGPU -.->|Zero-Latency Offline Fallback| Agent
```

---

## 📊 Interlinking Matrix (Folder by Folder)

| # | Folder Name | Status | Interlinking Details |
| :- | :--- | :---: | :--- |
| 1 | **`Bhavya's AI Master Hub`** | 🔗 **Central Gateway** | **Interlinked to all 17 apps.** Acts as the central 3D entry point and navigation portal with live redirection buttons to every app. |
| 2 | **`Bhavya's AI Agent`** | 🔗 **Deeply Interlinked** | **Interlinked to AI Assistant & Supabase.** Shares universal login (`authSync.js`), cross-app telemetry, `Smart Router`, and `Synapse Memory`. |
| 3 | **`Bhavya's AI Assistant`** | 🔗 **Deeply Interlinked** | **Interlinked to AI Agent & Supabase.** Shares user authentication (`college_notes`), telemetry counters, and multi-chat cloud synchronization. |
| 4 | **`Bhavya's AI DocuMind`** | 🔗 **Interlinked** | Connected to **`Synapse Memory`** for storing/querying vector embeddings and to the **`Master Hub`** for launching. |
| 5 | **`Bhavya's AI Coding Tutor`** | 🔗 **Interlinked via Hub** | Accessible from **`Master Hub`**; shares identical provider keys and Monaco execution environment. Can also run standalone. |
| 6 | **`Bhavya's DeepSearch`** | 🔗 **Interlinked via Hub** | Accessible from **`Master Hub`**; feeds cited research summaries to **`AI Assistant`** and **`AI Agent`**. |
| 7 | **`Bhavya's AI Audio Lab`** | 🔗 **Interlinked via Hub** | Accessible from **`Master Hub`**; provides neural voice synthesis tools for the ecosystem. Can run standalone. |
| 8 | **`Bhavya's AI Media Studio`** | 🔗 **Interlinked via Hub** | Accessible from **`Master Hub`**; generates visual assets and banners used across the ecosystem. Can run standalone. |
| 9 | **`Bhavya's AI Vision Lab`** | 🔗 **Interlinked via Hub** | Accessible from **`Master Hub`**; handles real-time camera OCR and visual inputs. Can run standalone. |
| 10 | **`Bhavya's Realtime Voice`** | 🔗 **Interlinked via Hub** | Accessible from **`Master Hub`**; handles bidirectional low-latency audio streaming with the Assistant. |
| 11 | **`Bhavya's AI Command OS`** | 🔗 **Interlinked via Hub** | Accessible from **`Master Hub`**; desktop windowing workspace that can embed and host other apps inside iframe windows. |
| 12 | **`Bhavya's AI Flow`** | 🔗 **Interlinked** | Connects to **`Bhavya's MCP Nexus`** and **`Bhavya's AI Agent`** to orchestrate multi-step autonomous workflows. |
| 13 | **`Bhavya's AI Sentinel`** | 🔗 **Interlinked** | Security firewall & credential vault protecting backend serverless proxies across all apps. |
| 14 | **`Bhavya's MCP Nexus`** | 🔗 **Interlinked** | Model Context Protocol bridge connecting external tools and APIs directly to **`AI Agent`** specialists. |
| 15 | **`Bhavya's Smart Router`** | 🔗 **Interlinked** | Dynamically routes prompts between Google Gemini, Groq, Cerebras, and OpenRouter for both **`AI Agent`** and **`AI Assistant`**. |
| 16 | **`Bhavya's Synapse Memory`** | 🔗 **Interlinked** | Long-term vector database used by **`AI Agent`** and **`DocuMind`** for document and conversation recall. |
| 17 | **`Bhavya's WebGPU Edge AI`** | 🔗 **Interlinked** | Provides on-device, offline neural fallback when no internet or API keys are present. |
| 18 | **`Bhavya's AI Extension`** | 🔗 **Interlinked** | Chrome/Edge companion extension providing instant 1-click side-panel access to **`Master Hub`** and **`AI Assistant`**. |
| 19 | **`Bhavya AI Master Hub Backup & Templates`** | 🛑 **Standalone (Offline)** | **Not interlinked.** Offline archive containing template assets and golden backup files. |

---

## 💡 Summary
* **Trio Core (`Master Hub` + `AI Agent` + `AI Assistant`)**: Deeply linked via live database synchronizations, unified authentication, token telemetry, and multi-session architecture.
* **Infrastructure Engines (`Router`, `Sentinel`, `Synapse`, `MCP`, `Flow`)**: Serve as shared functional backbones providing memory, rate-limiting, and protocol connectivity.
* **Specialized Labs (`Audio`, `Vision`, `Media`, `Voice`, `Coding Tutor`)**: Designed modularly—linked via the Master Hub launcher, yet capable of 100% standalone execution.
* **Backup Folder**: Fully isolated and safe from runtime changes.
