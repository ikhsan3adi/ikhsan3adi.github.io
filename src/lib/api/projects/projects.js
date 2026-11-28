const githubApiLink = 'https://api.github.com/repos/ikhsan3adi';

/** @type {import('./types').Project[]} */
export const initialProjects = [
  {
    id: 'lyrachi',
    name: 'Lyrachi',
    date: '2026-11-25',
    url: `${githubApiLink}/lyrachi`,
    description:
      'Terminal app that shows synchronized lyrics for whatever your music player is playing, timed to playback. Written in Rust with ratatui. Picks up playback through MPRIS, Windows SMTC, macOS MediaRemote and AppleScript, MPD, and WebNowPlaying. Five display modes with word-level karaoke highlighting, translations, and duet detection. Lyrics resolve from local files and online providers, cached in SQLite. Also ships a headless mode for status bars like waybar. Published on crates.io.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/lyrachi/raw/master/',
    imageUrl:
      'https://repository-images.githubusercontent.com/1469513763/39fd4253-dc2c-42fa-b4dd-abeac494e843',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/lyrachi/master/README.md',
    tags: ['rust', 'ratatui', 'tui', 'lyrics', 'cli']
  },
  {
    id: 'ai-sales-aegisworks',
    name: 'AI Sales Agent B2B & CRM Enterprise System',
    date: '2026-10-23',
    description:
      'B2B sales CRM built at Aegisworks during a 17-week internship. Go backend with Next.js frontend. Built WhatsApp inbox with multi-account support, real-time sync via SSE, Kanban with drag-and-drop, and AI draft reply powered by OpenAI & Claude API. Worked across 4 sprints as a full-stack developer intern.',
    noGithub: true,
    url: '',
    hasLivePreview: true,
    livePreviewUrl: 'https://aisalesdev.aegis.co.id',
    readmeBaseUrl: 'https://raw.githubusercontent.com/ikhsan3adi/calculator/master/ai-sales/',
    imageUrl:
      'https://raw.githubusercontent.com/ikhsan3adi/calculator/master/ai-sales/images/hero.png',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/calculator/master/ai-sales/README.md',
    tags: ['go', 'nextjs', 'postgresql', 'whatsapp', 'ai-agent']
  },
  {
    id: 'gemini-web2api',
    name: 'Gemini Web2API',
    date: '2026-08-01',
    url: `${githubApiLink}/gemini-web2api`,
    description:
      "High-performance Go proxy that converts Google Gemini's web interface into OpenAI-compatible and Anthropic Messages APIs. Zero cost, no API key needed, single static binary. Works with Codex CLI, Gemini CLI, and Claude Code. Features TLS impersonation to bypass Cloudflare/WAF, multimodal vision uploads, tool calling, adjustable thinking depth, stateful multi-turn sessions with context compression, and dynamic model discovery from your account roster.",
    readmeBaseUrl: 'https://github.com/ikhsan3adi/gemini-web2api/raw/main/',
    imageUrl:
      'https://repository-images.githubusercontent.com/1318987224/e6f7275b-f8ab-4934-957d-566ea25a2c7c',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/gemini-web2api/main/README.md',
    tags: ['gemini', 'openai', 'proxy', 'ai-agent', 'chatbot']
  },
  {
    id: 'sycorax-cressida',
    name: 'Sycorax Cressida',
    date: '2026-07-26',
    url: `${githubApiLink}/sycorax_cressida`,
    description:
      'Cross-platform IPTV player app built with Flutter. Local SQLite database via Drift for caching channels, feeds, streams, countries, languages, and categories. Features Material 3 Expressive design with shape morphing animations, media_kit for HLS streaming, Riverpod state management, favorite channels, and a staggered grid UI. Targets Android, Web, Linux, iOS, macOS, and Windows.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/sycorax_cressida/raw/master/',
    imageUrl:
      'https://repository-images.githubusercontent.com/1313251065/5ea41ee2-5592-4639-b186-3f6ddaa908aa',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/sycorax_cressida/master/README.md',
    tags: ['flutter', 'iptv', 'sqlite', 'android', 'streaming', 'cross-platform', 'hls']
  },
  {
    id: 'ruwet-meter',
    name: 'RuwetMeter',
    date: '2026-06-27',
    url: `${githubApiLink}/RuwetMeter`,
    description:
      'AI Agent buat mantau keruwetan Indonesia. Scrape berita, analisis pakai LLM, dengan chatbot RAG interaktif.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/RuwetMeter/raw/master/',
    imageUrl: 'https://github.com/ikhsan3adi/RuwetMeter/raw/master/img/RuwetMeter.png',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/RuwetMeter/master/README.md',
    tags: ['ai-agent', 'chatbot', 'rag', 'svelte', 'hono', 'postgresql', 'pgvector', 'rss']
  },
  {
    id: 'ngasih-tau-ada-bis-di-sarijadi-atau-nggak',
    name: 'Ngasih Tau Ada Bis di Sarijadi Atau Nggak',
    date: '2026-06-05',
    url: `${githubApiLink}/ngasih-tau-ada-bis-di-sarijadi-atau-nggak`,
    description:
      'Small side project to monitor bus positions in Sarijadi area and notify when buses enter/exit geofence zones. Maps bus movements, sends Telegram notifications with live location updates.',
    readmeBaseUrl:
      'https://github.com/ikhsan3adi/ngasih-tau-ada-bis-di-sarijadi-atau-nggak/raw/master/',
    imageUrl:
      'https://repository-images.githubusercontent.com/1260532468/31892f37-4a2e-47ea-8c30-4ee5007f0dce',
    readmeUrl:
      'https://raw.githubusercontent.com/ikhsan3adi/ngasih-tau-ada-bis-di-sarijadi-atau-nggak/master/README.md',
    tags: ['typescript', 'bun', 'telegram', 'geofence', 'bus-tracking', 'react', 'vite']
  },
  {
    id: 'kegiatin',
    name: 'Kegiatin: Event Management App',
    date: '2026-04-21',
    url: `${githubApiLink}/kegiatin`,
    description:
      'Kegiatin is an Offline-First mobile app designed for managing the activities of the Persis Youth Organization in Bandung Regency. The app supports the creation of events (single or series events), RSVPs via unique QR codes, offline attendance tracking using a local database with automatic synchronization to the server when the device is online, as well as digital archiving of event materials and documentation.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/kegiatin/raw/master/',
    imageUrl:
      'https://opengraph.githubassets.com/5a06fc8ab7c7cf4667a8236ff16ac689f9e18d32e065f2c99adab225bd7b388e/ikhsan3adi/kegiatin',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/kegiatin/master/README.md',
    tags: ['flutter', 'nestjs', 'postgresql']
  },
  {
    id: 'polban-datacore',
    name: 'Polban DataCore',
    date: '2025-10-24',
    url: `https://api.github.com/repos/muhamadSyahid/polban-datacore`,
    description:
      'Polban DataCore is the main aggregator and backend of the Polban Dataverse ecosystem. It bridges raw data sources with data visualization. Its main responsibilities include extracting raw data such as students, lecturers, and academic data from DataHub, loading the data into an internal database for processing, transforming and aggregating the raw data into meaningful statistics and materialized views, and serving the processed data through a fast, cached REST API.',
    readmeBaseUrl: 'https://github.com/muhamadSyahid/polban-datacore/raw/main/',
    imageUrl:
      'https://opengraph.githubassets.com/0590d0149fd3bc46940190830ca2f13798a84a9bd124901af357843662aeef30/muhamadSyahid/polban-datacore',
    readmeUrl: 'https://raw.githubusercontent.com/muhamadSyahid/polban-datacore/main/README.md',
    tags: ['nestjs', 'drizzle', 'postgresql', 'redis']
  },
  {
    id: 'godot-outline-quest',
    name: 'Pattern Block Activity Game: Outline Quest',
    date: '2025-10-16',
    url: `${githubApiLink}/godot-outline-quest`,
    description:
      'Outline Quest is a Pattern Block Activity game developed using the Godot Engine and C#. Players arrange geometric blocks to complete the outlines of animals such as ants, butterflies, and spiders. The game implements concepts of 2D geometric transformations (translation, rotation) and drag-and-drop interactions.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/godot-outline-quest/raw/main/',
    imageUrl:
      'https://github.com/ikhsan3adi/godot-outline-quest/raw/main/.image/README/preview-menu.png',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/godot-outline-quest/main/README.md',
    tags: ['godot', 'csharp', 'dotnet']
  },
  {
    id: 'jump-and-survive',
    name: '2D Platformer Game: Jump & Survive',
    date: '2025-02-10',
    url: `${githubApiLink}/c5-jump-and-survive`,
    description:
      'Jump & Survive is a simple 2D platformer game created using the C programming language and the SDL3 library. In this game, players control the main character, who must jump and avoid obstacles to reach the final goal.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/c5-jump-and-survive/raw/main/',
    imageUrl:
      'https://github.com/ikhsan3adi/c5-jump-and-survive/raw/docs/docs/image/how-to-play/menu.png',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/c5-jump-and-survive/main/README.md',
    tags: ['c', 'sdl3', 'gnu-make']
  },
  {
    id: 'c-snake-game',
    name: 'Snake Game Using C',
    date: '2024-11-25',
    url: `${githubApiLink}/c-snake-game`,
    readmeBaseUrl: 'https://github.com/ikhsan3adi/c-snake-game/raw/master/',
    imageUrl: 'https://github.com/ikhsan3adi/c-snake-game/raw/master/images/preview.gif',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/c-snake-game/master/README.md',
    tags: ['c', 'curses', 'gnu-make']
  },
  {
    id: 'absensi-karyawan-gps-barcode',
    name: 'Absensi Karyawan GPS Barcode',
    date: '2024-06-15',
    url: `${githubApiLink}/absensi-karyawan-gps-barcode`,
    readmeBaseUrl: 'https://github.com/ikhsan3adi/absensi-karyawan-gps-barcode/raw/master/',
    imageUrl:
      'https://repository-images.githubusercontent.com/815384595/821ebf14-dec1-4dcf-a3bd-f40958891963',
    readmeUrl:
      'https://raw.githubusercontent.com/ikhsan3adi/absensi-karyawan-gps-barcode/master/README.md',
    tags: ['laravel', 'livewire', 'jetstream']
  },
  {
    id: 'markdown-translator',
    name: 'Markdown Translator Action',
    date: '2024-03-22',
    url: `${githubApiLink}/markdown-translator`,
    description:
      'GitHub Action to translate any Markdown/README files to any language. Supports multiple files and subdirectories with configurable target languages via Google Cloud Translate.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/markdown-translator/raw/master/',
    imageUrl:
      'https://opengraph.githubassets.com/e0ce213cd3b34531b66e865f3f136b3fc98e4e3020159c6f019381e767f050a6/ikhsan3adi/markdown-translator',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/markdown-translator/master/README.md',
    tags: ['typescript', 'github-actions', 'markdown', 'translation', 'localization']
  },
  {
    id: 'backtix',
    name: 'BackTix: Event & Ticketing App',
    date: '2024-02-06',
    url: `${githubApiLink}/backtix`,
    description:
      'Open source event and ticketing app with NestJS backend, SvelteKit admin panel, and Flutter mobile app. Features Midtrans payments, Google Sign-In, Prisma with PostgreSQL, and Open Street Map integration.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/backtix/raw/main/',
    imageUrl: 'https://github.com/ikhsan3adi/backtix/raw/main/assets/social_preview.png',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/backtix/main/README.md',
    tags: ['flutter', 'nestjs', 'svelte', 'prisma', 'postgresql', 'midtrans']
  },
  {
    id: 'quick-social',
    name: 'Quick Social App',
    date: '2023-11-27',
    url: `${githubApiLink}/quick_social`,
    description:
      'Flutter simple social media app UI prototype. Features feed page, story view, profile pages, comment bottom sheet, and notification page with responsive multiplatform design.',
    readmeBaseUrl: 'https://github.com/ikhsan3adi/quick_social/raw/main/',
    imageUrl:
      'https://github.com/ikhsan3adi/quick_social/raw/main/.screenshots/quick_social_banner.png',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/quick_social/main/README.md',
    tags: ['flutter', 'dart', 'android', 'ios', 'ui']
  },
  {
    id: 'sistem-perpustakaan-qr-code',
    name: 'BukuHub: Sistem Perpustakaan',
    date: '2023-09-07',
    url: `${githubApiLink}/sistem-perpustakaan-qr-code`,
    readmeBaseUrl: 'https://github.com/ikhsan3adi/sistem-perpustakaan-qr-code/raw/main/',
    imageUrl:
      'https://github.com/ikhsan3adi/sistem-perpustakaan-qr-code/raw/main/screenshots/home.png',
    readmeUrl:
      'https://raw.githubusercontent.com/ikhsan3adi/sistem-perpustakaan-qr-code/main/README.md',
    tags: ['codeigniter', 'mysql', 'bootstrap']
  },
  {
    id: 'flutter-auction-app',
    name: 'Flutter Auction App',
    date: '2023-04-22',
    url: `${githubApiLink}/flutter-auction-app`,
    readmeBaseUrl: 'https://github.com/ikhsan3adi/flutter-auction-app/raw/master/',
    imageUrl: 'https://github.com/ikhsan3adi/Flutter-Auction-App/raw/master/images/banner.png',
    readmeUrl: 'https://raw.githubusercontent.com/ikhsan3adi/flutter-auction-app/master/README.md',
    tags: ['flutter', 'codeigniter', 'mysql']
  },
  {
    id: 'absensi-sekolah-qr-code',
    name: 'Sistem Absensi QR Code',
    date: '2023-02-24',
    url: `${githubApiLink}/absensi-sekolah-qr-code`,
    readmeBaseUrl: 'https://github.com/ikhsan3adi/absensi-sekolah-qr-code/raw/master/',
    imageUrl:
      'https://github.com/ikhsan3adi/absensi-sekolah-qr-code/raw/master/screenshots/new-hero.png',
    readmeUrl:
      'https://raw.githubusercontent.com/ikhsan3adi/absensi-sekolah-qr-code/master/README.md',
    tags: ['codeigniter', 'mysql']
  }
];
