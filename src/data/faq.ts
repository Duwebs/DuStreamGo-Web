export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How can I watch a Telegram video without downloading it first?",
    answer:
      "Forward or send any supported video to @DuStreamGoBot on Telegram. Within seconds, the bot replies with a short, private streaming link. Tap Stream to play the video directly in your mobile or desktop browser, or copy the link into VLC or MX Player without saving the full file to your device storage."
  },
  {
    question: "How do I use @DuStreamGoBot to convert a Telegram file to a stream link?",
    answer:
      "Open @DuStreamGoBot in Telegram and tap Start. Forward any video, audio file, PDF, image, or ZIP archive directly into the chat. No complicated commands are required. Streamable media receives both Stream and Download buttons, while archives receive a direct Download button."
  },
  {
    question: "Does DuStreamGo work on Android, iOS, PC, and VLC?",
    answer:
      "Yes. Because DuStreamGo generates standard HTTPS links with HTTP Range (206 Partial Content) support, your links work on Android, iPhone, iPad, Windows, and macOS browsers. For formats like MKV or HEVC that some mobile browsers cannot decode natively, paste the Stream link into VLC or MX Player Network Stream."
  },
  {
    question: "What is the maximum file size and link expiry time?",
    answer:
      "On the Free tier, you can generate links for files up to 150 MB with a 6-hour link expiry (TTL) and 1 active concurrent stream slot. Upgrading to Pro Monthly raises your limit to 2048 MB per file, extends link expiry to 7 days, and unlocks 3 concurrent stream slots."
  },
  {
    question: "What is the difference between Free, Pro Monthly (250 Stars), and Top-Up Pack (50 Stars)?",
    answer:
      "Free lets you test the bot with 1 active slot, 150 MB max file size, and 6-hour link TTL. Pro Monthly (250 Telegram Stars) is the best value for regular users, offering unlimited links, up to 2048 MB files, 7-day expiry, 3 concurrent slots, and priority streaming. Top-Up Pack (50 Telegram Stars) adds 15 instant stream credits without changing your billing cycle."
  },
  {
    question: "How do Telegram Stars payments work?",
    answer:
      "All upgrades and credit packs are billed natively inside Telegram using Telegram Stars (XTR). Tap Plans & Perks or /plan inside @DuStreamGoBot, choose Pro Monthly or Top-Up 15 Credits, and confirm the native Telegram invoice. Your new limits activate immediately after payment confirmation."
  },
  {
    question: "How does the DuStreamGo referral program work?",
    answer:
      "Run /referral in @DuStreamGoBot to get your personal invite link. When a friend joins using your link and completes their first qualified stream or first Telegram Stars purchase, you earn bonus stream credits automatically. Referral bonuses apply to link quota only (capped monthly) and never alter concurrent stream slots."
  },
  {
    question: "How do I redeem a promo code in @DuStreamGoBot?",
    answer:
      "Tap Redeem Code from the /start menu or type /redeem followed by your code (for example, /redeem DSG-XXXX-XXXX). Valid single-use or limited-use codes immediately add stream credits or activate a pass on your account and expire automatically once claimed."
  },
  {
    question: "Are my DuStreamGo streaming links permanent?",
    answer:
      "No. For privacy and abuse prevention, every signed link expires automatically after its tier TTL (6 hours on Free or 7 days on Pro Monthly). You can also view your active links anytime with /myfiles and revoke any link immediately using /revoke or the inline Revoke button."
  }
];
