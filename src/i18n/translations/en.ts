import type { SiteDictionary } from '../types';

export const en: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — Telegram File to Direct Stream Link Bot (@DuStreamGoBot)',
    description:
      'Convert Telegram videos, audio, PDFs, and files into instant direct streaming links. Watch Telegram videos without downloading in Chrome, Safari, VLC, or MX Player.',
    freeOfferDesc: '150 MB max file size, 6-hour link expiry, 1 active concurrent stream slot.',
    proOfferDesc: 'Unlimited links, up to 2048 MB per file, 7-day link expiry, 3 concurrent stream slots.',
    topupOfferDesc: 'Instant +15 stream credits without changing your billing cycle.',
  },
  nav: {
    howItWorks: 'How It Works',
    features: 'Features',
    pricing: 'Plans',
    guide: 'VLC Guide',
    faq: 'FAQ',
    cta: 'Open @DuStreamGoBot',
    languageLabel: 'Language',
  },
  hero: {
    badge: '⚡ Telegram File-to-Direct-Stream Bot',
    h1: 'Stream Telegram Files Instantly — No Waiting for Downloads',
    sub: 'DuStreamGo (@DuStreamGoBot) is a fast Telegram file to direct stream link bot that turns supported Telegram videos, audio, PDFs, and archives into clean, short HTTPS links for Chrome, Safari, Android, iOS, and VLC.',
    primaryCta: 'Open @DuStreamGoBot',
    secondaryCta: 'View Plans',
    meta: 'Zero disk storage • HTTP Range (206) seeking • Up to 2048 MB per file on Pro',
    mockStatus: 'online',
    mockFileMeta: '184.5 MB • Video',
    mockReadyTitle: '⚡ DuStreamGo Link Ready',
    mockReadyMeta: 'Expires in 7d • Smooth seeking',
    mockStreamBtn: '▶ Stream',
    mockDownloadBtn: '⬇ Download',
  },
  howItWorks: {
    heading: 'How to Convert Any Telegram File to a Stream Link',
    sub: 'No commands to memorize. Forward your media and start watching in seconds.',
    steps: [
      {
        title: 'Forward Any File',
        body: 'Send or forward a video, audio track, PDF, image, or ZIP archive directly to @DuStreamGoBot in Telegram.',
      },
      {
        title: 'Get a Clean Short Link',
        body: 'Receive an encrypted, short streaming URL immediately along with your remaining quota and link expiry time.',
      },
      {
        title: 'Instant Stream & Seek',
        body: 'Watch Telegram videos without downloading in your browser, or open the link in VLC or MX Player with smooth seeking.',
      },
    ],
  },
  features: {
    heading: 'Why Creators & Viewers Choose DuStreamGo',
    sub: 'Engineered as a dedicated Telegram video streaming bot for speed, privacy, and reliability.',
    items: [
      {
        title: 'Zero-Wait HTTP Range Seeking',
        body: 'Full 206 Partial Content support lets you jump to any timestamp immediately without buffering the entire file first.',
      },
      {
        title: 'Clean Short Branded Links',
        body: 'Compact HMAC-signed URLs replace messy, oversized tokens so links copy cleanly into external media players.',
      },
      {
        title: 'Multi-Device & VLC Ready',
        body: 'Works seamlessly across Android, iOS, Windows, macOS, and smart TVs via standard browsers, VLC, or MX Player.',
      },
      {
        title: 'Ephemeral Privacy Controls',
        body: 'Files are proxied without permanent disk writes, links auto-expire after their TTL, and /myfiles lets you /revoke anytime.',
      },
      {
        title: 'Smart Media Buttons',
        body: 'Streamable videos, audio, PDFs, and images show both Stream and Download buttons, while ZIP archives stay clean with Download only.',
      },
      {
        title: 'Referrals & Promo Codes',
        body: 'Earn monthly bonus credits via /referral when invited friends stream or upgrade, or claim /redeem promo codes instantly.',
      },
    ],
  },
  pricing: {
    heading: 'Simple Plans Powered by Telegram Stars',
    sub: 'Start free and upgrade inside @DuStreamGoBot whenever you need larger files or longer link expiry.',
    free: {
      title: 'Free Tier',
      price: '0 Stars',
      unit: '/ starter credits',
      desc: 'Ideal for testing short clips, documents, and quick previews.',
      bullets: [
        'Up to 150 MB max file size',
        '6-hour link expiry (TTL)',
        '1 active concurrent stream slot',
        'Standard streaming queue',
      ],
      cta: 'Try Free in Telegram',
    },
    pro: {
      badge: '★ Best Value',
      title: 'Pro Monthly',
      price: '250 Stars',
      unit: '/ 30 days',
      desc: 'Built for heavy viewers, large 1080p/4K videos, and multi-device streaming.',
      bullets: [
        'Unlimited link generations',
        'Up to 2048 MB max file size',
        '7-day link expiry (TTL)',
        '3 active concurrent stream slots',
        'Priority queue & smooth seeking',
      ],
      cta: 'Get Pro in @DuStreamGoBot',
    },
    topup: {
      title: 'Top-Up Pack',
      price: '50 Stars',
      unit: '/ one-time',
      desc: 'Instant extra quota without changing your current billing cycle.',
      bullets: [
        '+15 instant stream credits',
        'Works within active plan file-size & TTL rules',
        'Never expires before use',
        'Instant activation via Stars',
      ],
      cta: 'Unlock 15 Credits',
    },
    note: 'All payments use native Telegram Stars (XTR) directly inside @DuStreamGoBot. Need billing help? Use /paysupport in the bot.',
  },
  guide: {
    heading: 'Practical Use Cases & Quick VLC Setup',
    sub: 'Save gigabytes of phone storage while keeping instant access to your Telegram media.',
    cards: [
      {
        title: 'Watch Long Lectures & Tutorials Anywhere',
        body: 'Instead of waiting for a 1.5 GB study video to download inside Telegram, forward it to @DuStreamGoBot and open the Stream link in your browser. Jump between chapters smoothly and close the tab when finished without cluttering your device storage.',
      },
      {
        title: 'Stream Telegram Files in VLC or MX Player',
        body: 'If a video uses MKV or HEVC codecs that your mobile browser cannot decode, tap and hold the Stream button in Telegram to copy the link. Open VLC or MX Player, select Network Stream, paste the URL, and enjoy hardware-accelerated playback with subtitles.',
      },
    ],
  },
  faq: {
    heading: 'Frequently Asked Questions',
    sub: 'Everything you need to know about @DuStreamGoBot, link expiry, and Telegram Stars.',
    items: [
      {
        question: 'How can I watch a Telegram video without downloading it first?',
        answer:
          'Forward or send any supported video to @DuStreamGoBot on Telegram. Within seconds, the bot replies with a short, private streaming link. Tap Stream to play the video directly in your mobile or desktop browser, or copy the link into VLC or MX Player without saving the full file to your device storage.',
      },
      {
        question: 'How do I use @DuStreamGoBot to convert a Telegram file to a stream link?',
        answer:
          'Open @DuStreamGoBot in Telegram and tap Start. Forward any video, audio file, PDF, image, or ZIP archive directly into the chat. No complicated commands are required. Streamable media receives both Stream and Download buttons, while archives receive a direct Download button.',
      },
      {
        question: 'Does DuStreamGo work on Android, iOS, PC, and VLC?',
        answer:
          'Yes. Because DuStreamGo generates standard HTTPS links with HTTP Range (206 Partial Content) support, your links work on Android, iPhone, iPad, Windows, and macOS browsers. For formats like MKV or HEVC that some mobile browsers cannot decode natively, paste the Stream link into VLC or MX Player Network Stream.',
      },
      {
        question: 'What is the maximum file size and link expiry time?',
        answer:
          'On the Free tier, you can generate links for files up to 150 MB with a 6-hour link expiry (TTL) and 1 active concurrent stream slot. Upgrading to Pro Monthly raises your limit to 2048 MB per file, extends link expiry to 7 days, and unlocks 3 concurrent stream slots.',
      },
      {
        question: 'What is the difference between Free, Pro Monthly (250 Stars), and Top-Up Pack (50 Stars)?',
        answer:
          'Free lets you test the bot with 1 active slot, 150 MB max file size, and 6-hour link TTL. Pro Monthly (250 Telegram Stars) is the best value for regular users, offering unlimited links, up to 2048 MB files, 7-day expiry, 3 concurrent slots, and priority streaming. Top-Up Pack (50 Telegram Stars) adds 15 instant stream credits without changing your billing cycle.',
      },
      {
        question: 'How do Telegram Stars payments work?',
        answer:
          'All upgrades and credit packs are billed natively inside Telegram using Telegram Stars (XTR). Tap Plans & Perks or /plan inside @DuStreamGoBot, choose Pro Monthly or Top-Up 15 Credits, and confirm the native Telegram invoice. Your new limits activate immediately after payment confirmation.',
      },
      {
        question: 'How does the DuStreamGo referral program work?',
        answer:
          'Run /referral in @DuStreamGoBot to get your personal invite link. When a friend joins using your link and completes their first qualified stream or first Telegram Stars purchase, you earn bonus stream credits automatically. Referral bonuses apply to link quota only (capped monthly) and never alter concurrent stream slots.',
      },
      {
        question: 'How do I redeem a promo code in @DuStreamGoBot?',
        answer:
          'Tap Redeem Code from the /start menu or type /redeem followed by your code (for example, /redeem DSG-XXXX-XXXX). Valid single-use or limited-use codes immediately add stream credits or activate a pass on your account and expire automatically once claimed.',
      },
      {
        question: 'Are my DuStreamGo streaming links permanent?',
        answer:
          'No. For privacy and abuse prevention, every signed link expires automatically after its tier TTL (6 hours on Free or 7 days on Pro Monthly). You can also view your active links anytime with /myfiles and revoke any link immediately using /revoke or the inline Revoke button.',
      },
    ],
  },
  footer: {
    credit: 'Built under Duwebs',
    languagesTitle: 'Languages',
  },
};
