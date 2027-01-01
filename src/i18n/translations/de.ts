import type { SiteDictionary } from '../types';

export const de: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — Telegram-Datei zu Direkt-Stream-Link Bot (@DuStreamGoBot)',
    description:
      'Wandle Telegram-Videos, Audio, PDFs und Dateien sofort in direkte Streaming-Links um. Schaue Telegram-Videos ohne Download in Chrome, Safari, VLC oder MX Player.',
    freeOfferDesc: 'Bis zu 150 MB Dateigröße, 6 Stunden Gültigkeit, 1 gleichzeitiger Stream.',
    proOfferDesc: 'Unbegrenzte Links, bis zu 2048 MB pro Datei, 7 Tage Gültigkeit, 3 gleichzeitige Streams.',
    topupOfferDesc: 'Sofort +15 Stream-Credits ohne Änderung deines Abrechnungszyklus.',
  },
  nav: {
    howItWorks: 'So geht’s',
    features: 'Funktionen',
    pricing: 'Preise',
    guide: 'VLC-Guide',
    faq: 'FAQ',
    cta: '@DuStreamGoBot öffnen',
    languageLabel: 'Sprache',
  },
  hero: {
    badge: '⚡ Telegram Datei-zu-Direkt-Stream Bot',
    h1: 'Telegram-Dateien Sofort Streamen — Ohne Auf Downloads Zu Warten',
    sub: 'DuStreamGo (@DuStreamGoBot) verwandelt unterstützte Telegram-Videos, Audios, PDFs und Archive in kurze, saubere HTTPS-Links für Chrome, Safari, Android, iOS und VLC.',
    primaryCta: '@DuStreamGoBot öffnen',
    secondaryCta: 'Pläne ansehen',
    meta: 'Keine Festplattenspeicherung • HTTP Range (206) Seeking • Bis zu 2048 MB im Pro-Tarif',
    mockStatus: 'online',
    mockFileMeta: '184,5 MB • Video',
    mockReadyTitle: '⚡ DuStreamGo-Link Bereit',
    mockReadyMeta: 'Läuft in 7d ab • Flüssiges Spulen',
    mockStreamBtn: '▶ Streamen',
    mockDownloadBtn: '⬇ Herunterladen',
  },
  howItWorks: {
    heading: 'So Wandelst Du Jede Telegram-Datei in einen Stream-Link um',
    sub: 'Keine komplizierten Befehle. Datei weiterleiten und in Sekunden abspielen.',
    steps: [
      {
        title: 'Datei Weiterleiten',
        body: 'Sende oder leite ein Video, eine Audiodatei, ein PDF, ein Bild oder ein ZIP-Archiv direkt an @DuStreamGoBot in Telegram.',
      },
      {
        title: 'Kurzen Link Erhalten',
        body: 'Du erhältst sofort eine verschlüsselte Kurz-URL inklusive verbleibendem Kontingent und Ablaufzeit.',
      },
      {
        title: 'Sofort Streamen & Spulen',
        body: 'Sieh dir Telegram-Videos ohne Download im Browser an oder öffne den Link in VLC oder MX Player.',
      },
    ],
  },
  features: {
    heading: 'Warum Nutzer DuStreamGo Wählen',
    sub: 'Entwickelt als spezialisierter Telegram-Video-Streaming-Bot für Tempo, Datenschutz und Stabilität.',
    items: [
      {
        title: 'Sofortiges HTTP Range Seeking',
        body: 'Volle 206-Partial-Content-Unterstützung ermöglicht direktes Springen zu jeder Zeitmarke ohne langes Puffern.',
      },
      {
        title: 'Saubere Kurze Links',
        body: 'Kompakte HMAC-signierte URLs ersetzen lange Tokens und lassen sich mühelos in externe Player kopieren.',
      },
      {
        title: 'Multi-Gerät & VLC-kompatibel',
        body: 'Funktioniert auf Android, iOS, Windows, macOS und Smart-TVs über Browser, VLC oder MX Player.',
      },
      {
        title: 'Datenschutz & Automatischer Ablauf',
        body: 'Keine dauerhafte Speicherung auf dem Server, automatisches Link-TTL und sofortiger Widerruf über /myfiles und /revoke.',
      },
      {
        title: 'Intelligente Medien-Buttons',
        body: 'Videos, Audio, PDFs und Bilder zeigen Stream + Download; ZIP-Archive zeigen übersichtlich nur Download.',
      },
      {
        title: 'Empfehlungen & Promo-Codes',
        body: 'Verdiene monatliche Bonus-Credits über /referral oder löse Aktionscodes direkt mit /redeem ein.',
      },
    ],
  },
  pricing: {
    heading: 'Klare Pläne mit Telegram Stars',
    sub: 'Starte kostenlos und upgrade direkt in @DuStreamGoBot, wenn du größere Dateien oder längere Laufzeiten brauchst.',
    free: {
      title: 'Free-Tarif',
      price: '0 Stars',
      unit: '/ Start-Credits',
      desc: 'Ideal zum Testen kurzer Clips, Dokumente und schneller Vorschauen.',
      bullets: [
        'Bis zu 150 MB max. Dateigröße',
        '6 Stunden Link-Gültigkeit (TTL)',
        '1 aktiver gleichzeitiger Stream',
        'Standard-Streaming-Warteschlange',
      ],
      cta: 'Kostenlos testen',
    },
    pro: {
      badge: '★ Bestes Angebot',
      title: 'Pro Monatlich',
      price: '250 Stars',
      unit: '/ 30 Tage',
      desc: 'Für Vielnutzer, große 1080p/4K-Videos und Streaming auf mehreren Geräten.',
      bullets: [
        'Unbegrenzte Link-Erstellung',
        'Bis zu 2048 MB max. Dateigröße',
        '7 Tage Link-Gültigkeit (TTL)',
        '3 aktive gleichzeitige Streams',
        'Prioritäts-Warteschlange & flüssiges Spulen',
      ],
      cta: 'Pro in @DuStreamGoBot holen',
    },
    topup: {
      title: 'Auflade-Paket',
      price: '50 Stars',
      unit: '/ einmalig',
      desc: 'Sofort zusätzliches Kontingent ohne Änderung deines Abrechnungszeitraums.',
      bullets: [
        '+15 sofortige Stream-Credits',
        'Gilt innerhalb der Dateigröße & TTL deines aktiven Tarifs',
        'Kein Verfall vor Nutzung',
        'Sofortige Aktivierung per Stars',
      ],
      cta: '15 Credits freischalten',
    },
    note: 'Alle Zahlungen erfolgen nativ über Telegram Stars (XTR) in @DuStreamGoBot. Hilfe gibt es über /paysupport.',
  },
  guide: {
    heading: 'Praxistipps & Schnelle VLC-Einrichtung',
    sub: 'Spare Gigabyte an Smartphone-Speicher und greife dennoch sofort auf deine Telegram-Medien zu.',
    cards: [
      {
        title: 'Lange Vorträge & Tutorials Überall Ansehen',
        body: 'Anstatt ein 1,5-GB-Lernvideo in Telegram herunterzuladen, leite es an @DuStreamGoBot weiter und öffne den Stream-Link im Browser, ohne deinen Speicher zu füllen.',
      },
      {
        title: 'Telegram-Dateien in VLC oder MX Player Abspielen',
        body: 'Bei MKV- oder HEVC-Videos kopierst du einfach die URL des Stream-Buttons, öffnest VLC oder MX Player → Netzwerkstream und startest die Hardware-Wiedergabe.',
      },
    ],
  },
  faq: {
    heading: 'Häufig Gestellte Fragen',
    sub: 'Alles Wichtige zu @DuStreamGoBot, Link-Laufzeit und Telegram Stars.',
    items: [
      {
        question: 'Wie kann ich ein Telegram-Video ohne Download ansehen?',
        answer:
          'Leite ein unterstütztes Video an @DuStreamGoBot in Telegram weiter. Innerhalb von Sekunden erhältst du einen kurzen, privaten Streaming-Link für Browser, VLC oder MX Player.',
      },
      {
        question: 'Wie nutze ich @DuStreamGoBot?',
        answer:
          'Öffne @DuStreamGoBot, tippe auf Start und leite ein Video, Audio, PDF, Bild oder ZIP in den Chat weiter. Abspielbare Dateien erhalten Stream- und Download-Buttons.',
      },
      {
        question: 'Funktioniert DuStreamGo auf Android, iOS, PC und VLC?',
        answer:
          'Ja. Die HTTPS-Links unterstützen HTTP Range (206 Partial Content) und laufen auf Android, iPhone, Windows, macOS sowie in VLC und MX Player.',
      },
      {
        question: 'Wie hoch sind maximale Dateigröße und Link-Laufzeit?',
        answer:
          'Im Free-Tarif gelten bis zu 150 MB pro Datei, 6 Stunden Gültigkeit (TTL) und 1 gleichzeitiger Stream. Pro Monatlich erhöht dies auf 2048 MB, 7 Tage Gültigkeit und 3 gleichzeitige Streams.',
      },
      {
        question: 'Was ist der Unterschied zwischen Free, Pro Monatlich (250 Stars) und Auflade-Paket (50 Stars)?',
        answer:
          'Free dient zum Testen (150 MB, 6h, 1 Stream). Pro Monatlich (250 Stars) bietet unbegrenzte Links bis 2048 MB, 7 Tage Laufzeit und 3 Streams. Das Auflade-Paket (50 Stars) fügt +15 Credits hinzu.',
      },
      {
        question: 'Wie funktionieren Zahlungen mit Telegram Stars?',
        answer:
          'Alle Upgrades werden direkt in Telegram mit Telegram Stars (XTR) über /plan in @DuStreamGoBot bezahlt und sofort aktiviert.',
      },
      {
        question: 'Wie funktioniert das Empfehlungsprogramm?',
        answer:
          'Mit /referral erhältst du deinen persönlichen Einladungslink. Sobald ein Freund seinen ersten qualifizierten Stream oder Stars-Kauf abschließt, erhältst du Bonus-Credits (monatlich begrenzt, ohne Änderung der Stream-Slots).',
      },
      {
        question: 'Wie löse ich einen Promo-Code ein?',
        answer:
          'Tippe auf Redeem Code oder sende /redeem gefolgt von deinem Code (z. B. /redeem DSG-XXXX-XXXX). Gültige Codes werden sofort gutgeschrieben.',
      },
      {
        question: 'Sind DuStreamGo-Links dauerhaft gültig?',
        answer:
          'Nein. Jeder signierte Link läuft nach seinem TTL automatisch ab (6 Stunden bei Free, 7 Tage bei Pro) und kann jederzeit per /myfiles oder /revoke widerrufen werden.',
      },
    ],
  },
  footer: {
    credit: 'Entwickelt unter Duwebs',
    languagesTitle: 'Sprachen',
  },
};
