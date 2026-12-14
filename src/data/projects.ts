import { Project, CategoryMeta } from "@/types/project";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "all",
    label: "Alle Produkte",
    description: "Komplettübersicht aller Extensions, Web-Applikationen und Entwickler-Tools.",
    iconName: "LayoutGrid",
  },
  {
    id: "extension",
    label: "Extensions",
    description: "Browser-Erweiterungen für Google Chrome & Chromium mit Fokus auf Manifest V3, Performance und Datenschutz.",
    iconName: "Puzzle",
  },
  {
    id: "webapp",
    label: "Web Apps",
    description: "Vollwertige moderne Webanwendungen mit reaktiven Benutzeroberflächen und Cloud-Anbindung.",
    iconName: "Globe",
  },
  {
    id: "tool",
    label: "HTML Tools",
    description: "Leichtgewichtige, clientseitige Helferwerkzeuge für Browser, Canvas und Produktivität.",
    iconName: "Wrench",
  },
  {
    id: "automation",
    label: "Automatisierung",
    description: "CLI-Skripte, Hintergrundprozesse und API-Integrationen zur Workflow-Optimierung.",
    iconName: "Cpu",
  },
  {
    id: "other",
    label: "Sonstige & Experimente",
    description: "Bibliotheken, APIs, Templates, Daten-Pipelines und experimentelle Utilities.",
    iconName: "Package",
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    "id": "kiniffler-stammtisch-app",
    "title": "KANPAI - Multi-Tenant Club & Game Platform",
    "tagline": "Multi-tenant club SaaS featuring modular dice & bowling games, smart treasury sync, and OKLCH theming.",
    "category": "webapp",
    "status": "production",
    "featured": true,
    "badge": "Active",
    "problemStatement": "Social clubs, bowling groups, and regular meetups struggle with fragmented scheduling, pen-and-paper scorekeeping across different pub games, and opaque treasury management. Existing single-purpose tools lack strict tenant isolation, customizable house rules, and frictionless member onboarding without exposing sensitive payment credentials.",
    "technicalSolution": "KANPAI is a serverless multi-tenant PWA built with Next.js 16 and Firebase, isolating every club under tenant-scoped Firestore collections and security rules. It combines a modular game plugin architecture (Kniffeln, Schocken, Kegeln) with configurable house rules, invite-link onboarding, dual payment reconciliation (1-click approval and webhook/IMAP ingestion), and a dynamic OKLCH theming engine.",
    "techStack": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Firebase Firestore",
      "Firebase Auth",
      "Firebase Cloud Functions",
      "OKLCH Color Engine",
      "Cloudinary",
      "PWA"
    ],
    "architectureHighlights": [
      "Strict Multi-Tenant Firestore Isolation with Role-Based Security Rules & Last-Admin Guard",
      "Modular Game Plugin Engine (Kniffeln, Schocken, Kegeln) with Per-Discipline Season Matrices",
      "Dual Payment Reconciliation via 1-Click Treasurer Approval, Smart-Pay QR Tokens & Webhook/IMAP",
      "Dynamic OKLCH 2-Color Design System & Persistent Multi-Tab Offline Sync via IndexedDB"
    ],
    "links": {
      "demoUrl": "https://webapp-stammtisch.web.app",
      "githubUrl": "https://github.com/Mello2110/Kiniffler-Stammtisch-App"
    },
    "stats": {
      "version": "v0.1.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://webapp-stammtisch.web.app",
      "description": "Live multi-tenant PWA hosted on Firebase Hosting with responsive mobile bottom navigation."
    },
    "icon": "/icons/projects/kiniffler-stammtisch-app.png"
  },
  {
    "id": "listz",
    "title": "Listz",
    "tagline": "Local-first PWA for smart shopping lists, recipes, and nested tasks with instant offline sync.",
    "category": "webapp",
    "status": "production",
    "featured": true,
    "badge": "Live PWA",
    "problemStatement": "Everyday organization is often hindered by fragmented apps for grocery shopping, recipes, and to-do lists, leading to tedious manual copying and high friction. Most modern task managers depend heavily on continuous cloud connectivity, causing frustrating latency and failures in offline environments like grocery stores or during travel. Furthermore, existing tools lack intelligent synchronization between recipe ingredients and shopping checklists.",
    "technicalSolution": "Listz provides a resilient local-first Progressive Web App built with React 18, TypeScript, and Dexie IndexedDB that delivers instantaneous zero-latency UI interactions offline and online. An outbox synchronization queue and Supabase Realtime channel propagate changes across devices while gracefully handling intermittent connectivity. The system includes an automated ingredient parser with smart merge addition, hierarchical subtasks with auto-completion, and physical database pruning to prevent storage bloat.",
    "techStack": [
      "React 18",
      "TypeScript",
      "Vite",
      "Dexie.js (IndexedDB)",
      "Supabase (PostgreSQL 15)",
      "Progressive Web App (PWA)",
      "@dnd-kit",
      "Cloudflare Pages"
    ],
    "architectureHighlights": [
      "Local-First Architecture: 0 ms interaction latency via Dexie.js and IndexedDB with background outbox synchronization",
      "Real-Time Collaboration: Supabase WebSockets with automated presence, reconnection handling, and battery-friendly delta sync",
      "Smart Ingredient Engine: Natural language ingredient parsing and automatic quantity aggregation during recipe transfers",
      "Hierarchical Task Automations: Nested checklist steps with automatic parent task resolution and physical database garbage collection"
    ],
    "links": {
      "demoUrl": "https://listz.pages.dev",
      "githubUrl": "https://github.com/Mello2110/Listz"
    },
    "stats": {
      "version": "v0.1.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://listz.pages.dev",
      "description": "Mobile-first touch UI optimized for handheld viewports (390x844)."
    },
    "icon": "/icons/projects/listz.png"
  },
  {
    "id": "lazyshorts",
    "title": "LazyShorts",
    "tagline": "Hands-free auto-advance, length filtering, and feedback skipping for YouTube Shorts and TikTok.",
    "category": "extension",
    "status": "production",
    "featured": true,
    "badge": "Chrome Web Store",
    "problemStatement": "Short-form video feeds on YouTube Shorts and TikTok loop clips indefinitely by default, forcing users into repetitive manual swipes. Viewers also still have to manually advance after dismissing unwanted clips or when encountering overly long videos, disrupting hands-free viewing.",
    "technicalSolution": "LazyShorts uses an event-driven Chrome Manifest V3 architecture with a background service worker for SPA navigation injection and a content script combining dual video-end detection (ended plus timeupdate guard), loop-freeze protection, and immediate metadata-based max-duration filtering. Multi-language negative-feedback actions are captured via event delegation, and all preferences persist locally via chrome.storage.sync with zero external network calls.",
    "techStack": [
      "JavaScript (ES2022+)",
      "Chrome Extension Manifest V3",
      "Chrome Web APIs",
      "HTML5 Video API",
      "CSS3"
    ],
    "architectureHighlights": [
      "Dual-trigger video completion engine combining ended events with a timeupdate loop-guard",
      "Immediate video-duration filtering (10-300s) synced with active-reel and TikTok feed transitions",
      "Multi-language negative-feedback event delegation across 14 YouTube UI locales",
      "Zero-telemetry client-side state persisted solely via chrome.storage.sync"
    ],
    "screenshots": [
      "/screenshots/lazyshorts/01-overview.png",
      "/screenshots/lazyshorts/02-feature.png",
      "/screenshots/lazyshorts/03-detail.png"
    ],
    "links": {
      "chromeWebStore": "https://chromewebstore.google.com/detail/lazyshorts/hjmljblglniihpkakmmckapbllfjhmbi?authuser=0&hl=de",
      "githubUrl": "https://github.com/Mello2110/LazyShorts"
    },
    "stats": {
      "version": "v1.7.0"
    },
    "categoryLabel": "Chrome Extension",
    "sandboxPreview": {
      "enabled": false
    },
    "icon": "/icons/projects/lazyshorts.png"
  },
  {
    "id": "colorcheck",
    "title": "ColorCheck",
    "tagline": "Perceptual OKLCH eyedropper, 60-30-10 palette extractor, and WCAG contrast studio for web designers.",
    "category": "extension",
    "status": "production",
    "featured": false,
    "badge": "Chrome Web Store",
    "problemStatement": "Digital designers and front-end developers struggle to sample true on-screen colors due to non-uniform legacy RGB/HSL models. Extracting harmonious, accessible UI palettes and verifying WCAG contrast or color vision deficiency legibility normally requires manual calculations across multiple external tools.",
    "technicalSolution": "ColorCheck integrates a shared client-side OKLab/OKLCH perceptual color engine with DeltaE clustering directly into a Manifest V3 Chrome extension. It combines a subpixel canvas loupe eyedropper, a 60-30-10 and saliency region extractor, real-time CVD simulation, WCAG auto-fixing, and CSS/Tailwind token export.",
    "techStack": [
      "JavaScript (ES2022)",
      "Chrome Extension Manifest V3",
      "OKLab / OKLCH Color Engine",
      "HTML5 Canvas API",
      "Chrome Storage API",
      "CSS3 Custom Properties"
    ],
    "architectureHighlights": [
      "Shared zero-dependency OKLab/OKLCH engine with gamut-mapped conversions, DeltaEOK distance, and WCAG 2.1 auto-fixer",
      "Idempotent Manifest V3 service worker and content script injection with protected-tab error handling",
      "Client-side Daltonization matrix simulation for Protanopia, Deuteranopia, Tritanopia, and Achromatopsia",
      "Proportional 60-30-10 and saliency palette clustering with one-click CSS Variables and Tailwind config export"
    ],
    "screenshots": [
      "/screenshots/colorcheck/01-overview.png",
      "/screenshots/colorcheck/02-feature.png"
    ],
    "links": {
      "chromeWebStore": "https://chromewebstore.google.com/detail/colorcheck/imikgfjdmlolmahfaigjmdlkhjpobhpe?authuser=0&hl=de",
      "githubUrl": "https://github.com/Mello2110/ColorCheck"
    },
    "stats": {
      "version": "v2.4.1"
    },
    "categoryLabel": "Chrome Extension",
    "sandboxPreview": {
      "enabled": false
    },
    "icon": "/icons/projects/colorcheck.png"
  },
  {
    "id": "track-dat-baby",
    "title": "BabyTrack",
    "tagline": "Collaborative child-care web app for tracking meals, milestones, growth, and health in real time.",
    "category": "webapp",
    "status": "production",
    "featured": false,
    "badge": "Web App",
    "problemStatement": "New parents and caregivers frequently struggle to coordinate feeding routines, diaper logs, medication schedules, growth metrics, and daily milestones across fragmented notes or chat messages. Without a synchronized timeline, handoffs between partners, babysitters, and family members lead to duplicate feedings or missed health observations. In addition, sensitive infant wellness records often lack centralized, privacy-first access control.",
    "technicalSolution": "BabyTrack delivers a real-time Next.js 14 application backed by Firebase Firestore for instantaneous synchronization, offline persistence, and granular document-level security. Caregiver collaboration is enforced via time-limited cryptographic invite tokens and role-based permissions, while an integrated Upstash QStash pipeline drives scheduled feeding and medication reminders. The interface utilizes a zero-overhead CSS custom property theming system and client-side internationalization for seamless everyday usage.",
    "techStack": [
      "Next.js 14",
      "TypeScript",
      "Firebase",
      "Firestore",
      "Tailwind CSS",
      "Upstash QStash",
      "Lucide React",
      "date-fns"
    ],
    "architectureHighlights": [
      "Real-time NoSQL state synchronization with Firebase Firestore and offline persistence",
      "Role-based caregiver access control with expiring single-use invite tokens",
      "Zero-runtime CSS custom properties theming engine (Warm Light, Espresso Dark, Soft Baby)",
      "Serverless scheduled health alarms via Upstash QStash and Firebase Admin"
    ],
    "screenshots": [
      "/screenshots/track-dat-baby/01-overview.png",
      "/screenshots/track-dat-baby/02-feature.png",
      "/screenshots/track-dat-baby/03-detail.png"
    ],
    "links": {
      "demoUrl": "https://track-dat-baby.vercel.app/",
      "githubUrl": "https://github.com/Mello2110/TrackDatBaby"
    },
    "stats": {
      "version": "v0.1.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://track-dat-baby.vercel.app/",
      "description": "Interactive sandbox preview of BabyTrack."
    },
    "icon": "/icons/projects/track-dat-baby.png"
  },
  {
    "id": "spieletag",
    "title": "Spieletag System",
    "tagline": "Turnkey game night manager with weighted game drawing, live scoring, and real-time cloud sync.",
    "category": "webapp",
    "status": "production",
    "featured": false,
    "badge": "Open Source",
    "problemStatement": "Coordinating game nights and party tournaments is often disrupted by chaotic scorekeeping, decision fatigue, and disjointed rule management. Traditional manual setups lack dynamic replay balancing, turn-by-turn fairness, and instant state sharing across participants' individual devices. Hosts frequently spend more time managing session logistics than actually playing.",
    "technicalSolution": "The application implements a lightweight, dependency-free Progressive Web App driven by a phase-based state machine and a hybrid urn-randomization algorithm with real-time probability redistribution. It combines local state persistence, procedural Web Audio generation, and Canvas animations with Firebase Realtime Database for live guest synchronization and community presets. A custom Service Worker caching strategy ensures full offline operability for local play.",
    "techStack": [
      "JavaScript (ES6+)",
      "HTML5 & CSS3",
      "Firebase Realtime Database",
      "Firebase Authentication",
      "Service Worker API (PWA)",
      "Web Audio API",
      "HTML5 Canvas API"
    ],
    "architectureHighlights": [
      "Zero-dependency single-page architecture with state-driven view transitions",
      "Hybrid urn-based weighted random algorithm with real-time probability recalculation",
      "Real-time multi-device synchronization via Firebase Realtime Database and Auth",
      "Offline-first PWA caching with background state persistence and reload recovery"
    ],
    "links": {
      "demoUrl": "https://mello2110.github.io/spieletag/",
      "githubUrl": "https://github.com/Mello2110/spieletag"
    },
    "stats": {
      "version": "v1.0.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://mello2110.github.io/spieletag/",
      "description": "Interactive sandbox preview of Spieletag System."
    },
    "icon": "/icons/projects/spieletag.png"
  },
  {
    "id": "bingo-multiplayer",
    "title": "Bingo — Realtime Multiplayer",
    "tagline": "Zero-install, real-time multiplayer bingo PWA powered by Firebase Realtime Database.",
    "category": "webapp",
    "status": "production",
    "featured": false,
    "badge": "Live Demo",
    "problemStatement": "Organizing spontaneous team games, icebreakers, or watch-party activities usually requires cumbersome account registrations, app installations, or static paper sheets. Existing digital bingo tools rarely provide real-time state synchronization or force users into rigid, pre-configured buzzword lists. This introduces high friction for distributed teams and casual social groups wanting an instant, customizable game.",
    "technicalSolution": "Bingo Multiplayer implements a zero-build single-file progressive web application backed by Firebase Realtime Database for sub-second state propagation. A distributed client-side state machine coordinates game phases (lobby, card preparation, active play) with persistent local session recovery. Procedural matrix evaluation dynamically computes winning lines across configurable grid sizes (3x3 to 5x5) without requiring dedicated backend compute.",
    "techStack": [
      "JavaScript (ES2022)",
      "HTML5",
      "CSS3",
      "Firebase Realtime Database",
      "Progressive Web App (PWA)",
      "Service Workers"
    ],
    "architectureHighlights": [
      "Single-File PWA Architecture with Zero-Build Overhead",
      "Sub-Second State Synchronization via Firebase Realtime Database",
      "Session-Resilient Local State Recovery & Sparse Array Normalization",
      "Algorithmic Procedural Win Detection across Dynamic Grid Sizes (3x3 - 5x5)"
    ],
    "screenshots": [
      "/screenshots/bingo-multiplayer/01-overview.png",
      "/screenshots/bingo-multiplayer/02-feature.png",
      "/screenshots/bingo-multiplayer/03-detail.png"
    ],
    "links": {
      "demoUrl": "https://mello2110.github.io/bingo/",
      "githubUrl": "https://github.com/Mello2110/bingo"
    },
    "stats": {
      "version": "v1.0.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://mello2110.github.io/bingo/",
      "description": "Interactive sandbox preview of Bingo — Realtime Multiplayer."
    },
    "icon": "/icons/projects/bingo-multiplayer.png"
  },
  {
    "id": "binary-explorer",
    "title": "0 / 1 — Binary Architecture & Data Explorer",
    "tagline": "Interactive zero-dependency explorer showing how identical binary sequences map across CPUs and data standards.",
    "category": "tool",
    "status": "production",
    "featured": false,
    "badge": "Open Source",
    "problemStatement": "Raw binary numbers look uniform on disk, making it difficult to grasp how identical sequences of ones and zeros are interpreted completely differently depending on the target processor instruction set or data encoding standard. Most online converters only translate binary to ASCII text without exposing machine-level decoding or abstraction layers.",
    "technicalSolution": "A single-file, zero-dependency web application implements deterministic instruction decoders and register-level execution for MOS 6502, Zilog Z80, CHIP-8, and Intel 8086 alongside bidirectional UTF-8, raw hex dump, 24-bit RGB, and 24-bit HSL views. Every decoded line, character, or color swatch links back to its exact source bytes via hover highlighting and contextual error tooltips.",
    "techStack": [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "Web Encoding API"
    ],
    "architectureHighlights": [
      "Deterministic opcode decoders and register-level ALU state execution for MOS 6502, Zilog Z80, CHIP-8, and Intel 8086.",
      "Two-dimensional navigation separating CPU architectures and abstraction layers (Assembler, C++, Python) from independent data standards (UTF-8, HEX, RGB, HSL).",
      "Bidirectional UTF-8 encoding/decoding using native TextEncoder and TextDecoder with per-byte error classification tooltips.",
      "Zero-dependency single-page architecture with responsive mobile touch controls and bilingual EN/DE interface."
    ],
    "screenshots": [
      "/screenshots/binary-explorer/desktop.png",
      "/screenshots/binary-explorer/mobile.png"
    ],
    "links": {
      "demoUrl": "https://mello2110.github.io/binary-explorer/",
      "githubUrl": "https://github.com/Mello2110/binary-explorer"
    },
    "stats": {
      "version": "v1.0.0"
    },
    "categoryLabel": "HTML Tool",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://mello2110.github.io/binary-explorer/",
      "description": "Zero-dependency static web application hosted on GitHub Pages."
    }
  },
  {
    "id": "twitch-tierlist-maker",
    "title": "Twitch Tierlist Maker",
    "tagline": "Interactive OBS broadcast overlay for live Twitch chat tierlist voting with real-time charts and IndexedDB storage.",
    "category": "tool",
    "status": "production",
    "featured": false,
    "badge": "OBS Studio Tool",
    "problemStatement": "Standard web-based tierlist makers lack native Twitch chat integration and force streamers to capture cluttered browser windows instead of clean 1920x1080 OBS overlays. Furthermore, storing dozens of custom item images in localStorage quickly hits the 5 MB browser quota limit.",
    "technicalSolution": "A self-contained single-file HTML5 broadcast application designed directly for OBS Studio Browser Sources, connecting to Twitch IRC over WebSockets with live Chart.js vote visualization. Uploaded images are compressed to WebP and persisted in IndexedDB to bypass localStorage limits while keeping all overlay controls, bilingual UI, and JSON backups offline-capable.",
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Chart.js",
      "IndexedDB",
      "Twitch IRC WebSocket"
    ],
    "architectureHighlights": [
      "Zero-dependency single-file architecture tailored for OBS Studio Browser Source and Interact window workflows",
      "IndexedDB image store with synchronous in-memory cache and automatic localStorage migration",
      "Twitch IRC WebSocket client with IRCv3 tags for broadcaster/moderator chat commands and silent exponential-backoff reconnect",
      "Scoped 1400x1032 overlays keeping the 520x520 OBS chat area unobstructed during pause and result screens"
    ],
    "screenshots": [
      "/screenshots/twitch-tierlist-maker/01-overview.png",
      "/screenshots/twitch-tierlist-maker/02-feature.png",
      "/screenshots/twitch-tierlist-maker/03-detail.png"
    ],
    "links": {
      "githubUrl": "https://github.com/Mello2110/twitch-tierlist-maker"
    },
    "stats": {
      "version": "v2.5.0"
    },
    "categoryLabel": "HTML Tool",
    "sandboxPreview": {
      "enabled": false
    }
  },
  {
    "id": "akquio",
    "title": "AKQUIO",
    "tagline": "AI-powered B2B sales intelligence platform combining lead discovery, Firecrawl enrichment, and Claude scoring.",
    "category": "webapp",
    "status": "production",
    "featured": false,
    "badge": "Active",
    "problemStatement": "Manual B2B prospecting across directories and company websites is slow, error-prone, and produces generic outreach with high bounce rates. Traditional scrapers rely on brittle regex patterns that miss decision-makers, hallucinate buying signals, and waste API credits on unqualified B2C businesses.",
    "technicalSolution": "AKQUIO orchestrates a cost-optimized multi-stage pipeline built with Fastify, SQLite, React, Firecrawl v2, and the Anthropic Claude SDK. It combines Google Maps discovery, rule- and Haiku-based pre-filtering, a direct-fetch-first extractor with 1-credit Firecrawl Markdown fallback, DNS MX verification, ID-mapped structured scoring, and human-in-the-loop SMTP outreach.",
    "techStack": [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Fastify",
      "Node.js",
      "SQLite",
      "Anthropic Claude SDK",
      "Firecrawl API",
      "Docker"
    ],
    "architectureHighlights": [
      "Two-stage lead qualification (portal domain filter + Claude Haiku pre-screening) before spending enrichment credits, cutting Firecrawl usage by ~70%.",
      "Direct-fetch-first website extraction with 1-credit Firecrawl Markdown fallback, strict source-text email verification, 30-day SQLite domain caching, and DNS MX checks.",
      "Persistent SQLite job queue with 3x parallel worker pool, Server-Sent Events (SSE) live progress, cancellation, and resume support.",
      "Forced tool-use structured outputs via @anthropic-ai/sdk with Zod validation, prompt caching, token/cost logging, and single-container Docker deployment."
    ],
    "screenshots": [
      "/screenshots/akquio/01-overview.png",
      "/screenshots/akquio/02-feature.png",
      "/screenshots/akquio/03-detail.png"
    ],
    "links": {
      "demoUrl": "/sandboxes/akquio/index.html",
      "githubUrl": "https://github.com/Mello2110/akquio"
    },
    "stats": {
      "version": "v6.1.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "/sandboxes/akquio/index.html",
      "description": "Interactive offline demo with sample B2B data (zero live backend, no login or API calls)."
    },
    "icon": "/icons/projects/akquio.png"
  },
  {
    "id": "cyberpunk2077-build-hud",
    "title": "CP2077 Modular Build HUD",
    "icon": "/icons/projects/cyberpunk2077-build-hud.png",
    "tagline": "Standalone single-file Cyberpunk 2077 (Patch 2.51) build planner with URL sharing and AI-agent JSON export.",
    "category": "tool",
    "status": "production",
    "featured": false,
    "badge": "Open Source",
    "problemStatement": "Planning late-game Cyberpunk 2077 builds across Patch 2.51 and Phantom Liberty requires tracking attribute caps, cascading perk prerequisites, cyberware capacity limits, and operating-system synergies simultaneously. Existing web planners often rely on heavy accounts, bloated UIs, or outdated patch tables that make rapid iteration and AI-assisted build sharing cumbersome.",
    "technicalSolution": "Implemented as a zero-dependency single-file HTML5 application containing an embedded 352-entry Patch 2.51 dataset (attributes, perks, cyberware, quickhacks, weapons, and Relic nodes) with instant EN/DE localization inside a non-scrolling 3-column tactical HUD. Client-side state auto-drafts and persists in localStorage, exports/imports .json backup files, serializes complete builds into URL-safe Base64 hashes (#b=...), and provides a one-click bilingual AI-agent prompt containing all valid entity IDs.",
    "techStack": [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "LocalStorage API",
      "SVG"
    ],
    "architectureHighlights": [
      "Zero-build single-file architecture bundling 352 Patch 2.51 game entities, EN/DE localization, CSS Grid HUD, and state engine in index.html",
      "Recursive perk prerequisite validation (req) and live cyberware capacity metering with Fury Zone and Overload states",
      "Context-sensitive right panel switching automatically between Quickhack Queue (Cyberdeck) and OS Telemetry (Sandevistan/Berserk/Chrome Compressor)",
      "Auto-draft localStorage persistence, .json file backup/restore, stateless Base64 URL-hash sharing (#b=...), and a bilingual AI-agent prompt generator"
    ],
    "screenshots": [
      "/screenshots/cyberpunk2077-build-hud/01-overview.png",
      "/screenshots/cyberpunk2077-build-hud/02-feature.png",
      "/screenshots/cyberpunk2077-build-hud/03-detail.png"
    ],
    "links": {
      "demoUrl": "https://mello2110.github.io/cyberpunk2077-build-hud/",
      "githubUrl": "https://github.com/Mello2110/cyberpunk2077-build-hud"
    },
    "stats": {
      "version": "v1.0.0"
    },
    "categoryLabel": "HTML Tool",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://mello2110.github.io/cyberpunk2077-build-hud/",
      "description": "Interactive Patch 2.51 Cyberpunk 2077 Build HUD hosted on GitHub Pages."
    }
  },
  {
    "id": "nazu-kreuzwortraetsel",
    "title": "NazuNazu",
    "icon": "/icons/projects/nazu-kreuzwortraetsel.jpg",
    "tagline": "Bilingual puzzle platform combining procedural crosswords, unique-solution Sudoku, and sliding block puzzles.",
    "category": "webapp",
    "status": "production",
    "featured": false,
    "badge": "Active",
    "problemStatement": "Casual browser puzzle games often rely on static word lists, repetitive layouts, or ad-heavy interfaces without persistent progression. Players who enjoy bilingual brainteasers lack a clean, unified platform that tracks XP, streaks, and mastery across multiple puzzle genres.",
    "technicalSolution": "NazuNazu pairs a deterministic, seeded puzzle engine in TypeScript with a Next.js App Router frontend and optional PostgreSQL/Prisma persistence. It generates validated German and English crosswords, uniquely solvable 9x9 Sudoku boards, and BFS-verified 6x6 sliding block puzzles with HMAC-signed session tokens and local-storage fallback.",
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Vitest",
      "CSS Modules"
    ],
    "architectureHighlights": [
      "Seeded procedural generators and validators for crosswords (DE/EN), 9x9 Sudoku, and 6x6 sliding block puzzles with optimal move counts.",
      "Dual-mode persistence supporting authenticated PostgreSQL accounts via Prisma as well as offline guest play backed by localStorage.",
      "HMAC-SHA256 signed HTTP-only session cookies and puzzle-start tokens with scrypt password hashing.",
      "Multi-theme CSS custom property system (Classic, Sakura, Cyber) paired with XP leveling, daily challenges, and 19 unlockable badges."
    ],
    "screenshots": [
      "/screenshots/nazu-kreuzwortraetsel/01-overview.png",
      "/screenshots/nazu-kreuzwortraetsel/02-feature.png",
      "/screenshots/nazu-kreuzwortraetsel/03-detail.png"
    ],
    "links": {
      "demoUrl": "https://nazunazu.vercel.app/",
      "githubUrl": "https://github.com/Mello2110/nazunazu"
    },
    "stats": {
      "version": "v0.1.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://nazunazu.vercel.app/",
      "description": "Live deployment hosted on Vercel with Neon PostgreSQL backend and offline guest mode."
    }
  },
  {
    "id": "progress-bars",
    "title": "Progress Bars",
    "tagline": "Multi-tenant meta-progression tracker for long-term numeric goals and weighted milestone blocks.",
    "category": "webapp",
    "status": "production",
    "featured": false,
    "badge": "Open Source",
    "problemStatement": "Long-term personal, financial, and learning goals often span months or years and get lost inside daily to-do apps. Traditional task managers focus on short-lived checklists instead of providing a calm, visual overview of cumulative progress and proportional milestones.",
    "technicalSolution": "Progress Bars is a Next.js 16 and TypeScript web application backed by Supabase PostgreSQL with strict Row Level Security and an instant LocalStorage preview fallback. It supports both ascending/descending numeric targets with checkpoint markers and weighted milestone blocks, plus drag-and-drop and keyboard reordering.",
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Vitest"
    ],
    "architectureHighlights": [
      "Repository pattern abstracting Supabase PostgreSQL (RLS) and LocalStorage demo persistence",
      "Dual progression engine supporting ascending/descending numeric ranges and weighted milestone blocks",
      "Native HTML <dialog> modals and slide-over drawer with accessible keyboard and mobile bar reordering",
      "Static export configuration with next/font/google optimization and Vitest unit test coverage"
    ],
    "screenshots": [
      "/screenshots/progress-bars/01-overview.png",
      "/screenshots/progress-bars/02-feature.png",
      "/screenshots/progress-bars/03-detail.png"
    ],
    "links": {
      "demoUrl": "https://progress-bars-bice.vercel.app",
      "githubUrl": "https://github.com/Mello2110/progress-bars"
    },
    "stats": {
      "version": "v0.1.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://progress-bars-bice.vercel.app",
      "description": "Live Next.js web app deployed on Vercel with Supabase Auth and multi-tenant Row Level Security."
    },
    "icon": "/icons/projects/progress-bars.svg"
  },
  {
    "id": "tabcontrol-fs",
    "title": "TabControl FS",
    "tagline": "Switch browser tabs and tab groups effortlessly in fullscreen using customizable 2-key shortcuts.",
    "category": "extension",
    "status": "production",
    "featured": false,
    "badge": "Chrome Web Store",
    "problemStatement": "Standard browser tab-switching shortcuts often fail or are intercepted when watching fullscreen videos or using web applications. Users also lack a fast way to toggle back to their last active tab or cycle through tab groups without leaving fullscreen.",
    "technicalSolution": "TabControl FS combines Manifest V3 global commands with a synchronous, dynamically-synced content script that intercepts customizable 2-key shortcuts before websites can swallow them. Tab history and switch statistics are persisted across service worker restarts using chrome.storage.session and chrome.storage.sync.",
    "techStack": [
      "JavaScript",
      "Manifest V3",
      "Chrome Extensions API",
      "HTML5",
      "CSS3"
    ],
    "architectureHighlights": [
      "Dynamic shortcut synchronization between chrome.commands and content.js via chrome.storage.local",
      "Synchronous keydown interception with editable-element guards to preserve text editing",
      "Session-persisted last-tab tracking via chrome.storage.session across MV3 service worker lifecycles",
      "Serialized counter updates via a promise queue to avoid chrome.storage.sync race conditions"
    ],
    "screenshots": [
      "/screenshots/tabcontrol-fs/01-overview.png",
      "/screenshots/tabcontrol-fs/02-feature.png"
    ],
    "links": {
      "chromeWebStore": "https://chromewebstore.google.com/detail/tabcontrol-fs/obmibkmhfjpdenhflhkmdpnnieldbmlb?authuser=0&hl=de"
    },
    "stats": {
      "version": "v1.5.1"
    },
    "categoryLabel": "Chrome Extension",
    "sandboxPreview": {
      "enabled": false
    },
    "icon": "/icons/projects/tabcontrol-fs.png"
  },
  {
    "id": "twitch-blind-ranking-maker",
    "title": "Twitch Blind Ranking Maker",
    "tagline": "Interactive 1920x1080 OBS overlay for multiplayer and Twitch chat blind ranking with live charts.",
    "category": "tool",
    "status": "production",
    "featured": false,
    "badge": "OBS Studio Tool",
    "problemStatement": "Running blind ranking games on Twitch with multiple players and live chat usually requires clunky spreadsheets or screen-capturing unformatted web pages without simultaneous reveal mechanics, chat vote averaging, or a clean 1920x1080 OBS layout. Furthermore, storing dozens of item images in localStorage quickly hits the 5 MB browser quota limit.",
    "technicalSolution": "A self-contained single-file HTML5 broadcast application designed directly for OBS Studio Browser Sources, connecting to Twitch IRC over WebSockets with live Chart.js vote distribution. Players and chat lock in hidden tier placements until the timer ends for a simultaneous reveal, while uploaded images are center-cropped, WebP-compressed, and persisted in IndexedDB.",
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Chart.js",
      "IndexedDB",
      "Twitch IRC WebSocket"
    ],
    "architectureHighlights": [
      "Zero-dependency single-file architecture tailored for OBS Studio Browser Source and Interact window workflows",
      "IndexedDB image store with synchronous in-memory cache and automatic localStorage migration",
      "Twitch IRC WebSocket client with IRCv3 tags for broadcaster/moderator chat commands and silent exponential-backoff reconnect",
      "Scoped 1400x1032 overlays keeping the 520x520 OBS chat area unobstructed during pause, reveal, and completion screens"
    ],
    "screenshots": [
      "/screenshots/twitch-blind-ranking-maker/01-overview.png",
      "/screenshots/twitch-blind-ranking-maker/02-feature.png",
      "/screenshots/twitch-blind-ranking-maker/03-detail.png"
    ],
    "links": {
      "githubUrl": "https://github.com/Mello2110/twitch-blind-ranking-maker"
    },
    "stats": {
      "version": "v2.0.0"
    },
    "categoryLabel": "HTML Tool",
    "sandboxPreview": {
      "enabled": false
    }
  },
  {
    "id": "twitch-monopoly-multiplayer",
    "title": "Twitch Monopoly Multiplayer",
    "tagline": "Interactive 1920x1080 OBS Monopoly overlay with live Twitch chat commands, auctions, and bilingual UI.",
    "category": "tool",
    "status": "production",
    "featured": false,
    "badge": "OBS Studio Tool",
    "problemStatement": "Running interactive multiplayer board games with Twitch chat usually requires clunky third-party browser captures, cluttered UIs, or manual chat moderation. Streamers need a clean 1920x1080 OBS Browser Source with native chat commands, real-time auctions, configurable rules, and an unobstructed 520x520 chat zone.",
    "technicalSolution": "A zero-build, single-file HTML5 broadcast application designed directly for OBS Studio Browser Sources, connecting to Twitch IRC over WebSockets with IRCv3 tags for subscriber/streamer routing. Supports 2 to 8 players, a complete 40-field board, live auctions, jail & building mechanics, Street Unlock bonuses, adjustable background opacity, bilingual UI (EN/DE), and full JSON backup/restore.",
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Twitch IRC WebSocket",
      "LocalStorage"
    ],
    "architectureHighlights": [
      "Zero-dependency single-file architecture tailored for OBS Studio Browser Source and Interact window workflows",
      "Full 40-field Monopoly ruleset for 2–8 players with streamer, chat, and subscriber-only player sources",
      "Twitch IRC WebSocket client with IRCv3 tags, PING/PONG heartbeat, auth-error handling, and silent exponential-backoff reconnect",
      "Scoped 1400x1032 overlays keeping the 520x520 OBS chat zone unobstructed during card popups, pause, and game-over screens"
    ],
    "screenshots": [
      "/screenshots/twitch-monopoly-multiplayer/01-overview.png",
      "/screenshots/twitch-monopoly-multiplayer/02-feature.png",
      "/screenshots/twitch-monopoly-multiplayer/03-detail.png"
    ],
    "links": {
      "githubUrl": "https://github.com/Mello2110/twitch-monopoly-multiplayer"
    },
    "stats": {
      "version": "v2.0.0"
    },
    "categoryLabel": "HTML Tool",
    "sandboxPreview": {
      "enabled": false
    }
  },
  {
    "id": "twitch-tournament-maker",
    "title": "Twitch Tournament Maker",
    "tagline": "Interactive OBS broadcast overlay for live Twitch chat King of the Hill & single-elimination bracket battles with real-time charts and IndexedDB storage.",
    "category": "tool",
    "status": "production",
    "featured": false,
    "badge": "OBS Studio Tool",
    "problemStatement": "Running community head-to-head battles or knockout tournaments on Twitch usually requires external websites with ads, mismatched aspect ratios, and manual vote counting. Furthermore, storing dozens of custom contestant images in localStorage quickly hits the 5 MB browser quota limit.",
    "technicalSolution": "A self-contained single-file HTML5 broadcast application designed directly for OBS Studio Browser Sources, connecting to Twitch IRC over WebSockets with live Chart.js vote visualization. Supports both King of the Hill and Single-Elimination Tournament Bracket modes, compresses uploaded images to WebP in IndexedDB, and provides bilingual UI, adjustable background opacity, and offline JSON backups.",
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Chart.js",
      "IndexedDB",
      "Twitch IRC WebSocket"
    ],
    "architectureHighlights": [
      "Zero-dependency single-file architecture tailored for OBS Studio Browser Source and Interact window workflows",
      "Dual game modes: King of the Hill (waiting/eliminated queues) and Single-Elimination Tournament Bracket with automatic bye balancing",
      "IndexedDB image store with synchronous in-memory cache and automatic localStorage migration",
      "Twitch IRC WebSocket client with IRCv3 tags for broadcaster/moderator chat commands and silent exponential-backoff reconnect",
      "Scoped 1400x1032 overlays keeping the 520x520 OBS chat area unobstructed during pause, result, and champion screens"
    ],
    "screenshots": [
      "/screenshots/twitch-tournament-maker/01-overview.png",
      "/screenshots/twitch-tournament-maker/02-feature.png",
      "/screenshots/twitch-tournament-maker/03-detail.png"
    ],
    "links": {
      "githubUrl": "https://github.com/Mello2110/twitch-tournament-maker"
    },
    "stats": {
      "version": "v2.0.0"
    },
    "categoryLabel": "HTML Tool",
    "sandboxPreview": {
      "enabled": false
    }
  },
  {
    "id": "wato-what-are-the-odds",
    "title": "WATO — What Are The Odds",
    "tagline": "Sudden-death probability game with real-time odds, unlockable tiers, and live Twitch/OBS stream integration.",
    "category": "webapp",
    "status": "production",
    "featured": false,
    "badge": "Live Web App",
    "problemStatement": "Casual probability games rarely surface exact compound odds or enforce true sudden-death stakes across heterogeneous random mechanics. Players and livestreamers also lack an integrated platform that combines cryptographically unbiased draws, persistent skill-unlocked bet tiers, and native Twitch chat voting.",
    "technicalSolution": "WATO pairs a React 19 and TypeScript frontend with a rejection-sampled Web Crypto RNG engine (crypto.getRandomValues) across coin sequences, multi-sided dice, and a 52-card deck. Account authentication, player profiles, and a capped 5,000-entry global leaderboard persist via Vercel Serverless Functions backed by PostgreSQL, complemented by a local Vite middleware fallback and a Twitch IRC WebSocket overlay.",
    "techStack": [
      "React 19",
      "TypeScript",
      "Vite",
      "PostgreSQL",
      "Vercel Functions",
      "Web Crypto API",
      "Twitch IRC WebSocket"
    ],
    "architectureHighlights": [
      "Rejection-sampled Web Crypto RNG engine (crypto.getRandomValues) computing exact compound probabilities and odds across Coin Flip, Dice Roll (d4/d6/d20), and 52-card Deck modes",
      "34 progression achievements unlocking deeper bet tiers, visual skins, reactive cursor charms, and a custom Glass UI Studio with live CSS custom property overrides",
      "Dual-mode REST API layer supporting Vercel Serverless Functions with PostgreSQL (pg) in production and zero-config Vite middleware JSON persistence in local development",
      "Dedicated Twitch Chat and OBS Browser Source overlay (?mode=twitch) connecting over wss://irc-ws.chat.twitch.tv with IRCv3 tags and automatic round resolution"
    ],
    "screenshots": [
      "/screenshots/wato-what-are-the-odds/01-overview.png",
      "/screenshots/wato-what-are-the-odds/02-feature.png",
      "/screenshots/wato-what-are-the-odds/03-detail.png"
    ],
    "links": {
      "demoUrl": "https://wato-what-are-the-odds.vercel.app",
      "githubUrl": "https://github.com/Mello2110/wato-what-are-the-odds"
    },
    "stats": {
      "version": "v1.0.0"
    },
    "categoryLabel": "Web App / PWA",
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://wato-what-are-the-odds.vercel.app",
      "description": "Live React 19 + Vercel Serverless web application with PostgreSQL persistence."
    },
    "icon": "/icons/projects/wato-what-are-the-odds.png"
  },
  {
    "id": "mellow-solutions-hub",
    "title": "Mellow Solutions Hub",
    "tagline": "Curated portfolio & product showcase for developer utilities, Chrome extensions, and web applications.",
    "icon": "/icon-192.png",
    "category": "webapp",
    "categoryLabel": "Fullstack Web App",
    "status": "production",
    "statusLabel": "Live Platform",
    "featured": false,
    "badge": "Portfolio & Hub",
    "problemStatement": "Developer portfolios often suffer from fragmented repositories, buried live demos, and a lack of architectural depth required for technical evaluations.",
    "technicalSolution": "A performance-tuned Next.js 15 web platform featuring viewport-snapping stages, instant client-side catalog filtering, and structured markdown ingestion.",
    "techStack": [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Lucide Icons",
      "Zod"
    ],
    "architectureHighlights": [
      "3-stage viewport snapping engine with zero-jitter catalog pinning",
      "Bilingual dictionary architecture with instant EN/DE switching",
      "Strict Zod-validated data pipeline for project case studies and live sandbox embeds",
      "Dark Swiss-precision aesthetic with high-resolution 2D vector branding"
    ],
    "links": {
      "githubUrl": "https://github.com/Mello2110/mellow-solutions-hub",
      "demoUrl": "https://mellow-solutions-hub.vercel.app"
    },
    "sandboxPreview": {
      "enabled": true,
      "embedUrl": "https://mellow-solutions-hub.vercel.app",
      "description": "Interactive live preview of the Mellow Solutions Hub platform."
    },
    "stats": {
      "version": "v1.0.0",
      "releaseDate": "2026"
    }
  }
];
