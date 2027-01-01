import type { SiteDictionary } from '../types';

export const fr: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — Bot Telegram pour Liens de Streaming Direct (@DuStreamGoBot)',
    description:
      'Convertissez vos vidéos, fichiers audio, PDF et archives Telegram en liens de streaming directs. Regardez vos vidéos Telegram sans téléchargement sur Chrome, Safari, VLC ou MX Player.',
    freeOfferDesc: 'Taille max 150 Mo, expiration 6h, 1 flux simultané actif.',
    proOfferDesc: 'Liens illimités, jusqu’à 2048 Mo par fichier, expiration 7 jours, 3 flux simultanés.',
    topupOfferDesc: '+15 crédits de streaming instantanés sans modifier votre cycle de facturation.',
  },
  nav: {
    howItWorks: 'Fonctionnement',
    features: 'Atouts',
    pricing: 'Tarifs',
    guide: 'Guide VLC',
    faq: 'FAQ',
    cta: 'Ouvrir @DuStreamGoBot',
    languageLabel: 'Langue',
  },
  hero: {
    badge: '⚡ Bot Telegram Fichier vers Streaming Direct',
    h1: 'Streamez Vos Fichiers Telegram Instantanément — Sans Attendre le Téléchargement',
    sub: 'DuStreamGo (@DuStreamGoBot) transforme vos vidéos, audios, PDF et fichiers Telegram compatibles en liens HTTPS courts pour navigateur, Android, iOS et VLC.',
    primaryCta: 'Ouvrir @DuStreamGoBot',
    secondaryCta: 'Voir les Tarifs',
    meta: 'Zéro stockage disque • Recherche HTTP Range (206) • Jusqu’à 2048 Mo en Pro',
    mockStatus: 'en ligne',
    mockFileMeta: '184,5 Mo • Vidéo',
    mockReadyTitle: '⚡ Lien DuStreamGo Prêt',
    mockReadyMeta: 'Expire dans 7j • Lecture fluide',
    mockStreamBtn: '▶ Lire',
    mockDownloadBtn: '⬇ Télécharger',
  },
  howItWorks: {
    heading: 'Comment Convertir un Fichier Telegram en Lien de Streaming',
    sub: 'Aucune commande complexe. Transférez votre fichier et lancez la lecture en quelques secondes.',
    steps: [
      {
        title: 'Transférez Votre Fichier',
        body: 'Envoyez ou transférez une vidéo, un audio, un PDF, une image ou un ZIP à @DuStreamGoBot sur Telegram.',
      },
      {
        title: 'Recevez un Lien Court',
        body: 'Obtenez immédiatement une URL courte et chiffrée avec votre quota restant et la durée de validité.',
      },
      {
        title: 'Streamez et Naviguez',
        body: 'Regardez la vidéo directement dans votre navigateur ou ouvrez le lien dans VLC ou MX Player.',
      },
    ],
  },
  features: {
    heading: 'Pourquoi Choisir DuStreamGo',
    sub: 'Conçu comme un bot de streaming vidéo Telegram axé sur la vitesse, la confidentialité et la fiabilité.',
    items: [
      {
        title: 'Navigation Instantanée HTTP Range',
        body: 'La prise en charge complète 206 Partial Content permet d’avancer à n’importe quel moment sans charger tout le fichier.',
      },
      {
        title: 'Liens Courts et Soignés',
        body: 'Des URL compactes signées HMAC remplacent les longs jetons pour être collées facilement dans VLC.',
      },
      {
        title: 'Multi-Appareils & Compatible VLC',
        body: 'Fonctionne sur Android, iOS, Windows, macOS et Smart TV via navigateur, VLC ou MX Player.',
      },
      {
        title: 'Liens Éphémères & Confidentialité',
        body: 'Aucune écriture permanente sur disque, expiration automatique (TTL) et révocation immédiate via /myfiles et /revoke.',
      },
      {
        title: 'Boutons Intelligents',
        body: 'Les vidéos, audios, PDF et images proposent Lire + Télécharger ; les archives ZIP proposent uniquement Télécharger.',
      },
      {
        title: 'Parrainage & Codes Promo',
        body: 'Gagnez des crédits bonus mensuels via /referral ou activez un code promo instantanément avec /redeem.',
      },
    ],
  },
  pricing: {
    heading: 'Des Tarifs Simples via Telegram Stars',
    sub: 'Commencez gratuitement et passez à la version supérieure dans @DuStreamGoBot selon vos besoins.',
    free: {
      title: 'Offre Gratuite',
      price: '0 Stars',
      unit: '/ crédits de départ',
      desc: 'Idéal pour tester des clips courts, documents et aperçus rapides.',
      bullets: [
        'Jusqu’à 150 Mo par fichier',
        'Expiration du lien sous 6 heures (TTL)',
        '1 flux simultané actif',
        'File de streaming standard',
      ],
      cta: 'Essayer Gratuitement',
    },
    pro: {
      badge: '★ Meilleure Offre',
      title: 'Pro Mensuel',
      price: '250 Stars',
      unit: '/ 30 jours',
      desc: 'Conçu pour les gros fichiers 1080p/4K et le streaming sur plusieurs appareils.',
      bullets: [
        'Génération de liens illimitée',
        'Jusqu’à 2048 Mo par fichier',
        'Expiration du lien de 7 jours (TTL)',
        '3 flux simultanés actifs',
        'File prioritaire & lecture fluide',
      ],
      cta: 'Passer Pro sur @DuStreamGoBot',
    },
    topup: {
      title: 'Pack Recharge',
      price: '50 Stars',
      unit: '/ achat unique',
      desc: 'Ajoutez du quota instantanément sans changer votre cycle de facturation.',
      bullets: [
        '+15 crédits de streaming instantanés',
        'Utilisable selon la taille max et le TTL de votre offre active',
        'N’expire pas avant utilisation',
        'Activation immédiate via Stars',
      ],
      cta: 'Débloquer 15 Crédits',
    },
    note: 'Tous les paiements utilisent Telegram Stars (XTR) directement dans @DuStreamGoBot. Besoin d’aide ? Tapez /paysupport.',
  },
  guide: {
    heading: 'Cas d’Usage & Configuration Rapide VLC',
    sub: 'Économisez des gigaoctets de stockage tout en gardant un accès immédiat à vos médias Telegram.',
    cards: [
      {
        title: 'Regardez des Cours et Tutoriels Partout',
        body: 'Au lieu d’attendre le téléchargement d’une vidéo de 1,5 Go dans Telegram, transférez-la à @DuStreamGoBot et ouvrez le lien dans votre navigateur sans saturer la mémoire du téléphone.',
      },
      {
        title: 'Lire des Fichiers Telegram dans VLC ou MX Player',
        body: 'Pour les codecs MKV ou HEVC non pris en charge par votre navigateur mobile, copiez le lien du bouton Lire et collez-le dans Flux Réseau sur VLC ou MX Player.',
      },
    ],
  },
  faq: {
    heading: 'Questions Fréquentes',
    sub: 'Tout savoir sur @DuStreamGoBot, l’expiration des liens et Telegram Stars.',
    items: [
      {
        question: 'Comment regarder une vidéo Telegram sans la télécharger ?',
        answer:
          'Transférez la vidéo à @DuStreamGoBot sur Telegram. Vous recevrez en quelques secondes un lien court privé à ouvrir dans votre navigateur ou dans VLC / MX Player sans enregistrer le fichier.',
      },
      {
        question: 'Comment utiliser @DuStreamGoBot pour obtenir un lien de streaming ?',
        answer:
          'Ouvrez @DuStreamGoBot, appuyez sur Démarrer et transférez une vidéo, un audio, un PDF, une image ou un ZIP. Les médias lisibles affichent Lire et Télécharger ; les archives affichent Télécharger.',
      },
      {
        question: 'DuStreamGo fonctionne-t-il sur Android, iOS, PC et VLC ?',
        answer:
          'Oui. Les liens HTTPS générés prennent en charge HTTP Range (206 Partial Content) et fonctionnent sur Android, iPhone, Windows, macOS ainsi que sur VLC et MX Player.',
      },
      {
        question: 'Quelles sont la taille maximale et la durée de validité des liens ?',
        answer:
          'L’offre Gratuite autorise jusqu’à 150 Mo par fichier, 6 heures de validité (TTL) et 1 flux simultané. Pro Mensuel passe à 2048 Mo, 7 jours de validité et 3 flux simultanés.',
      },
      {
        question: 'Quelle différence entre Gratuit, Pro Mensuel (250 Stars) et Pack Recharge (50 Stars) ?',
        answer:
          'Gratuit permet de tester (150 Mo, 6h, 1 flux). Pro Mensuel (250 Stars) offre des liens illimités jusqu’à 2048 Mo, 7 jours de validité et 3 flux. Le Pack Recharge (50 Stars) ajoute +15 crédits sans changer votre abonnement.',
      },
      {
        question: 'Comment fonctionnent les paiements Telegram Stars ?',
        answer:
          'Tous les achats se font nativement via Telegram Stars (XTR) avec la commande /plan dans @DuStreamGoBot. Vos nouveaux droits sont activés dès confirmation.',
      },
      {
        question: 'Comment fonctionne le programme de parrainage ?',
        answer:
          'Tapez /referral dans @DuStreamGoBot pour obtenir votre lien d’invitation. Vous recevez des crédits bonus mensuels dès qu’un ami effectue son premier streaming ou premier achat Stars (sans augmenter les flux simultanés).',
      },
      {
        question: 'Comment utiliser un code promo dans @DuStreamGoBot ?',
        answer:
          'Appuyez sur Redeem Code ou tapez /redeem suivi de votre code (ex. /redeem DSG-XXXX-XXXX). Les crédits ou passes sont appliqués immédiatement.',
      },
      {
        question: 'Les liens DuStreamGo sont-ils permanents ?',
        answer:
          'Non. Chaque lien expire automatiquement après son TTL (6 heures en Gratuit, 7 jours en Pro Mensuel) et peut être révoqué à tout moment avec /myfiles ou /revoke.',
      },
    ],
  },
  footer: {
    credit: 'Développé sous Duwebs',
    languagesTitle: 'Langues',
  },
};
