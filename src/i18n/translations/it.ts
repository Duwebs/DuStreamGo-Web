import type { SiteDictionary } from '../types';

export const it: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — Bot Telegram per Link Diretti di Streaming (@DuStreamGoBot)',
    description:
      'Converti video, audio, PDF e file di Telegram in link diretti di streaming all’istante. Guarda i video di Telegram senza scaricarli su Chrome, Safari, VLC o MX Player.',
    freeOfferDesc: 'Dimensione max 150 MB, scadenza 6 ore, 1 streaming simultaneo.',
    proOfferDesc: 'Link illimitati, fino a 2048 MB per file, scadenza 7 giorni, 3 streaming simultanei.',
    topupOfferDesc: '+15 crediti di streaming immediati senza cambiare il ciclo di fatturazione.',
  },
  nav: {
    howItWorks: 'Come Funziona',
    features: 'Funzioni',
    pricing: 'Piani',
    guide: 'Guida VLC',
    faq: 'FAQ',
    cta: 'Apri @DuStreamGoBot',
    languageLabel: 'Lingua',
  },
  hero: {
    badge: '⚡ Bot Telegram da File a Streaming Diretto',
    h1: 'Riproduci File Telegram all’Istante — Senza Attendere i Download',
    sub: 'DuStreamGo (@DuStreamGoBot) trasforma video, audio, PDF e archivi Telegram compatibili in link HTTPS brevi e puliti per Chrome, Safari, Android, iOS e VLC.',
    primaryCta: 'Apri @DuStreamGoBot',
    secondaryCta: 'Vedi i Piani',
    meta: 'Zero spazio su disco • Ricerca HTTP Range (206) • Fino a 2048 MB con Pro',
    mockStatus: 'online',
    mockFileMeta: '184,5 MB • Video',
    mockReadyTitle: '⚡ Link DuStreamGo Pronto',
    mockReadyMeta: 'Scade tra 7g • Avanzamento fluido',
    mockStreamBtn: '▶ Streaming',
    mockDownloadBtn: '⬇ Scarica',
  },
  howItWorks: {
    heading: 'Come Convertire Qualsiasi File Telegram in un Link di Streaming',
    sub: 'Nessun comando complicato. Inoltra il file e inizia a guardare in pochi secondi.',
    steps: [
      {
        title: 'Inoltra Qualsiasi File',
        body: 'Invia o inoltra un video, un audio, un PDF, un’immagine o un archivio ZIP a @DuStreamGoBot su Telegram.',
      },
      {
        title: 'Ottieni un Link Breve',
        body: 'Ricevi subito un URL breve e crittografato insieme alla tua quota residua e alla scadenza.',
      },
      {
        title: 'Riproduci e Scorri',
        body: 'Guarda i video Telegram senza scaricarli nel browser o aprili in VLC o MX Player.',
      },
    ],
  },
  features: {
    heading: 'Perché Scegliere DuStreamGo',
    sub: 'Progettato come bot dedicato allo streaming video su Telegram per velocità, privacy e affidabilità.',
    items: [
      {
        title: 'Ricerca Istantanea HTTP Range',
        body: 'Il supporto completo 206 Partial Content consente di saltare a qualsiasi minuto senza attendere il caricamento completo.',
      },
      {
        title: 'Link Brevi e Puliti',
        body: 'URL compatti firmati HMAC sostituiscono lunghi token per copiarli facilmente nei player esterni.',
      },
      {
        title: 'Multi-Dispositivo e VLC Ready',
        body: 'Funziona su Android, iOS, Windows, macOS e Smart TV tramite browser, VLC o MX Player.',
      },
      {
        title: 'Privacy e Link Temporanei',
        body: 'Nessuna scrittura permanente su disco, scadenza automatica (TTL) e revoca immediata con /myfiles e /revoke.',
      },
      {
        title: 'Pulsanti Intelligenti',
        body: 'Video, audio, PDF e immagini mostrano Streaming e Scarica; gli archivi ZIP mostrano solo Scarica.',
      },
      {
        title: 'Referral e Codici Promo',
        body: 'Ottieni crediti mensili bonus con /referral oppure riscatta subito un codice con /redeem.',
      },
    ],
  },
  pricing: {
    heading: 'Piani Semplici con Telegram Stars',
    sub: 'Inizia gratis e passa a Pro dentro @DuStreamGoBot quando hai bisogno di file più grandi.',
    free: {
      title: 'Piano Gratis',
      price: '0 Stars',
      unit: '/ crediti iniziali',
      desc: 'Ideale per testare brevi clip, documenti e anteprime rapide.',
      bullets: [
        'Fino a 150 MB per file',
        'Scadenza del link dopo 6 ore (TTL)',
        '1 streaming simultaneo attivo',
        'Coda di streaming standard',
      ],
      cta: 'Prova Gratis su Telegram',
    },
    pro: {
      badge: '★ Miglior Valore',
      title: 'Pro Mensile',
      price: '250 Stars',
      unit: '/ 30 giorni',
      desc: 'Pensato per video 1080p/4K pesanti e streaming su più dispositivi.',
      bullets: [
        'Generazione illimitata di link',
        'Fino a 2048 MB per file',
        'Scadenza del link di 7 giorni (TTL)',
        '3 streaming simultanei attivi',
        'Coda prioritaria e ricerca fluida',
      ],
      cta: 'Attiva Pro su @DuStreamGoBot',
    },
    topup: {
      title: 'Pacchetto Ricarica',
      price: '50 Stars',
      unit: '/ acquisto singolo',
      desc: 'Quota extra immediata senza modificare il tuo ciclo di fatturazione.',
      bullets: [
        '+15 crediti di streaming immediati',
        'Valido entro i limiti di dimensione e TTL del piano attivo',
        'Non scade prima dell’uso',
        'Attivazione istantanea con Stars',
      ],
      cta: 'Sblocca 15 Crediti',
    },
    note: 'Tutti i pagamenti usano Telegram Stars (XTR) direttamente dentro @DuStreamGoBot. Serve aiuto? Usa /paysupport.',
  },
  guide: {
    heading: 'Casi d’Uso e Configurazione Rapida VLC',
    sub: 'Risparmia gigabyte sul telefono mantenendo accesso immediato ai tuoi media Telegram.',
    cards: [
      {
        title: 'Guarda Lezioni Lunghe e Tutorial Ovunque',
        body: 'Invece di scaricare un video da 1,5 GB in Telegram, inoltralo a @DuStreamGoBot e apri il link nel browser senza riempire la memoria del dispositivo.',
      },
      {
        title: 'Riproduci File Telegram su VLC o MX Player',
        body: 'Per i formati MKV o HEVC non supportati dal browser mobile, copia il link dal pulsante Streaming e incollalo in Flusso di Rete su VLC o MX Player.',
      },
    ],
  },
  faq: {
    heading: 'Domande Frequenti',
    sub: 'Tutto su @DuStreamGoBot, scadenza dei link e Telegram Stars.',
    items: [
      {
        question: 'Come guardare un video Telegram senza scaricarlo prima?',
        answer:
          'Inoltra qualsiasi video compatibile a @DuStreamGoBot su Telegram. In pochi secondi riceverai un link breve privato da aprire nel browser, su VLC o MX Player senza salvare il file.',
      },
      {
        question: 'Come si usa @DuStreamGoBot?',
        answer:
          'Apri @DuStreamGoBot, tocca Avvia e inoltra un video, audio, PDF, immagine o ZIP. I contenuti riproducibili mostrano Streaming e Scarica; gli archivi mostrano solo Scarica.',
      },
      {
        question: 'DuStreamGo funziona su Android, iOS, PC e VLC?',
        answer:
          'Sì. I link HTTPS supportano HTTP Range (206 Partial Content) e funzionano su browser Android, iPhone, Windows, macOS e su VLC o MX Player.',
      },
      {
        question: 'Quali sono la dimensione massima e la durata dei link?',
        answer:
          'Il piano Gratis supporta fino a 150 MB, 6 ore di validità (TTL) e 1 streaming simultaneo. Pro Mensile arriva a 2048 MB, 7 giorni di validità e 3 streaming simultanei.',
      },
      {
        question: 'Qual è la differenza tra Gratis, Pro Mensile (250 Stars) e Pacchetto Ricarica (50 Stars)?',
        answer:
          'Gratis è per testare (150 MB, 6h, 1 slot). Pro Mensile (250 Stars) offre link illimitati fino a 2048 MB, 7 giorni e 3 slot. Il Pacchetto Ricarica (50 Stars) aggiunge +15 crediti senza cambiare abbonamento.',
      },
      {
        question: 'Come funzionano i pagamenti con Telegram Stars?',
        answer:
          'Tutti gli acquisti avvengono nativamente tramite Telegram Stars (XTR) con /plan dentro @DuStreamGoBot e si attivano subito dopo la conferma.',
      },
      {
        question: 'Come funziona il programma referral?',
        answer:
          'Usa /referral su @DuStreamGoBot per ottenere il tuo link invito. Quando un amico completa il primo streaming o il primo acquisto Stars, ricevi crediti bonus (con limite mensile e senza modificare gli slot simultanei).',
      },
      {
        question: 'Come riscattare un codice promo?',
        answer:
          'Tocca Redeem Code o scrivi /redeem seguito dal codice (es. /redeem DSG-XXXX-XXXX) per attivare subito i crediti o il pass.',
      },
      {
        question: 'I link di DuStreamGo sono permanenti?',
        answer:
          'No. Ogni link scade automaticamente dopo il proprio TTL (6 ore su Gratis, 7 giorni su Pro) e può essere revocato in qualsiasi momento con /myfiles o /revoke.',
      },
    ],
  },
  footer: {
    credit: 'Sviluppato sotto Duwebs',
    languagesTitle: 'Lingue',
  },
};
