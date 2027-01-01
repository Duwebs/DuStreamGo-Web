import type { SiteDictionary } from '../types';

export const es: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — Bot de Telegram para Enlaces Directos de Streaming (@DuStreamGoBot)',
    description:
      'Convierte videos, audio, PDFs y archivos de Telegram en enlaces directos de streaming al instante. Mira videos de Telegram sin descargar en Chrome, Safari, VLC o MX Player.',
    freeOfferDesc: 'Tamaño máximo de 150 MB, expiración de 6 horas y 1 transmisión simultánea.',
    proOfferDesc: 'Enlaces ilimitados, hasta 2048 MB por archivo, expiración de 7 días y 3 transmisiones simultáneas.',
    topupOfferDesc: '+15 créditos de streaming al instante sin cambiar tu ciclo de facturación.',
  },
  nav: {
    howItWorks: 'Cómo Funciona',
    features: 'Funciones',
    pricing: 'Planes',
    guide: 'Guía VLC',
    faq: 'Preguntas',
    cta: 'Abrir @DuStreamGoBot',
    languageLabel: 'Idioma',
  },
  hero: {
    badge: '⚡ Bot de Telegram de Archivo a Streaming Directo',
    h1: 'Reproduce Archivos de Telegram al Instante — Sin Esperar Descargas',
    sub: 'DuStreamGo (@DuStreamGoBot) convierte videos, audios, PDFs y archivos compatibles de Telegram en enlaces HTTPS cortos y limpios para reproducir en Chrome, Safari, Android, iOS y VLC.',
    primaryCta: 'Abrir @DuStreamGoBot',
    secondaryCta: 'Ver Planes',
    meta: 'Sin almacenamiento en disco • Búsqueda HTTP Range (206) • Hasta 2048 MB en Pro',
    mockStatus: 'en línea',
    mockFileMeta: '184.5 MB • Video',
    mockReadyTitle: '⚡ Enlace DuStreamGo Listo',
    mockReadyMeta: 'Expira en 7d • Reproducción fluida',
    mockStreamBtn: '▶ Reproducir',
    mockDownloadBtn: '⬇ Descargar',
  },
  howItWorks: {
    heading: 'Cómo Convertir Cualquier Archivo de Telegram en Enlace de Streaming',
    sub: 'Sin comandos complicados. Reenvía tu archivo y empieza a verlo en segundos.',
    steps: [
      {
        title: 'Reenvía Cualquier Archivo',
        body: 'Envía o reenvía un video, audio, PDF, imagen o archivo ZIP directamente a @DuStreamGoBot en Telegram.',
      },
      {
        title: 'Obtén un Enlace Corto',
        body: 'Recibe al instante una URL corta y cifrada junto con tu cuota restante y el tiempo de expiración.',
      },
      {
        title: 'Reproduce y Adelanta',
        body: 'Mira videos de Telegram sin descargarlos en tu navegador, o ábrelos en VLC o MX Player con búsqueda fluida.',
      },
    ],
  },
  features: {
    heading: 'Por Qué Creadores y Usuarios Eligen DuStreamGo',
    sub: 'Diseñado como un bot especializado en streaming de video en Telegram por su velocidad, privacidad y estabilidad.',
    items: [
      {
        title: 'Búsqueda Instantánea HTTP Range',
        body: 'El soporte completo 206 Partial Content te permite saltar a cualquier minuto al instante sin esperar a que cargue todo el archivo.',
      },
      {
        title: 'Enlaces Cortos y Limpios',
        body: 'URLs compactas firmadas con HMAC reemplazan tokens largos para copiarlas fácilmente en reproductores externos.',
      },
      {
        title: 'Compatible con VLC y Múltiples Dispositivos',
        body: 'Funciona en Android, iOS, Windows, macOS y Smart TVs desde navegadores estándar, VLC o MX Player.',
      },
      {
        title: 'Privacidad y Enlaces Efímeros',
        body: 'Los archivos se transmiten sin guardarse en disco, los enlaces caducan automáticamente y /myfiles permite usar /revoke cuando quieras.',
      },
      {
        title: 'Botones Inteligentes según Archivo',
        body: 'Videos, audios, PDFs e imágenes muestran Reproducir y Descargar; los archivos ZIP muestran solo Descargar para mayor claridad.',
      },
      {
        title: 'Referidos y Códigos Promo',
        body: 'Gana créditos mensuales con /referral cuando tus amigos completen su primer stream o compra, o canjea códigos con /redeem.',
      },
    ],
  },
  pricing: {
    heading: 'Planes Simples con Telegram Stars',
    sub: 'Comienza gratis y mejora dentro de @DuStreamGoBot cuando necesites archivos más grandes o mayor duración.',
    free: {
      title: 'Plan Gratis',
      price: '0 Stars',
      unit: '/ créditos iniciales',
      desc: 'Ideal para probar clips cortos, documentos y vistas previas rápidas.',
      bullets: [
        'Hasta 150 MB por archivo',
        'Expiración del enlace en 6 horas (TTL)',
        '1 transmisión simultánea activa',
        'Cola estándar de streaming',
      ],
      cta: 'Probar Gratis en Telegram',
    },
    pro: {
      badge: '★ Mejor Valor',
      title: 'Pro Mensual',
      price: '250 Stars',
      unit: '/ 30 días',
      desc: 'Pensado para uso intensivo, videos 1080p/4K pesados y múltiples dispositivos.',
      bullets: [
        'Generación de enlaces ilimitada',
        'Hasta 2048 MB por archivo',
        'Expiración del enlace de 7 días (TTL)',
        '3 transmisiones simultáneas activas',
        'Cola prioritaria y búsqueda fluida',
      ],
      cta: 'Obtener Pro en @DuStreamGoBot',
    },
    topup: {
      title: 'Paquete Extra',
      price: '50 Stars',
      unit: '/ pago único',
      desc: 'Cuota extra al instante sin modificar tu ciclo de facturación actual.',
      bullets: [
        '+15 créditos de streaming al instante',
        'Funciona bajo las reglas de tamaño y TTL de tu plan activo',
        'Nunca caducan antes de usarse',
        'Activación inmediata con Stars',
      ],
      cta: 'Desbloquear 15 Créditos',
    },
    note: 'Todos los pagos usan Telegram Stars (XTR) directamente dentro de @DuStreamGoBot. ¿Necesitas ayuda? Usa /paysupport en el bot.',
  },
  guide: {
    heading: 'Casos de Uso y Configuración Rápida en VLC',
    sub: 'Ahorra gigabytes de almacenamiento en tu teléfono manteniendo acceso instantáneo a tus archivos.',
    cards: [
      {
        title: 'Mira Clases Largas y Tutoriales en Cualquier Lugar',
        body: 'En lugar de esperar a descargar un video de estudio de 1.5 GB en Telegram, reenvíalo a @DuStreamGoBot y abre el enlace en tu navegador. Avanza entre capítulos sin llenar la memoria de tu dispositivo.',
      },
      {
        title: 'Reproduce Archivos de Telegram en VLC o MX Player',
        body: 'Si un video usa códecs MKV o HEVC que tu navegador móvil no reproduce, mantén pulsado el botón Reproducir en Telegram para copiar el enlace. Abre VLC o MX Player, elige Flujo de Red, pega la URL y disfruta con aceleración por hardware.',
      },
    ],
  },
  faq: {
    heading: 'Preguntas Frecuentes',
    sub: 'Todo lo que necesitas saber sobre @DuStreamGoBot, expiración de enlaces y Telegram Stars.',
    items: [
      {
        question: '¿Cómo puedo ver un video de Telegram sin descargarlo primero?',
        answer:
          'Reenvía o envía cualquier video compatible a @DuStreamGoBot en Telegram. En segundos recibirás un enlace corto y privado. Toca Reproducir para verlo en tu navegador o copia el enlace en VLC o MX Player sin guardar el archivo completo.',
      },
      {
        question: '¿Cómo uso @DuStreamGoBot para convertir un archivo de Telegram en enlace de streaming?',
        answer:
          'Abre @DuStreamGoBot en Telegram y pulsa Iniciar. Reenvía cualquier video, audio, PDF, imagen o archivo ZIP al chat. Los archivos reproducibles muestran botones de Reproducir y Descargar, y los archivos comprimidos muestran Descargar.',
      },
      {
        question: '¿Funciona DuStreamGo en Android, iOS, PC y VLC?',
        answer:
          'Sí. DuStreamGo genera enlaces HTTPS estándar compatibles con HTTP Range (206 Partial Content), por lo que funcionan en navegadores de Android, iPhone, Windows y macOS, así como en VLC y MX Player.',
      },
      {
        question: '¿Cuál es el tamaño máximo de archivo y el tiempo de expiración?',
        answer:
          'En el plan Gratis el límite es de 150 MB por archivo, con 6 horas de vigencia (TTL) y 1 transmisión simultánea. Con Pro Mensual el límite sube a 2048 MB por archivo, 7 días de vigencia y 3 transmisiones simultáneas.',
      },
      {
        question: '¿Cuál es la diferencia entre Gratis, Pro Mensual (250 Stars) y Paquete Extra (50 Stars)?',
        answer:
          'Gratis permite probar con 1 transmisión simultánea, 150 MB y 6 horas de vigencia. Pro Mensual (250 Telegram Stars) ofrece enlaces ilimitados, hasta 2048 MB, 7 días de vigencia y 3 transmisiones simultáneas. El Paquete Extra (50 Telegram Stars) añade +15 créditos de streaming al instante sin cambiar tu ciclo.',
      },
      {
        question: '¿Cómo funcionan los pagos con Telegram Stars?',
        answer:
          'Todas las mejoras se pagan de forma nativa dentro de Telegram con Telegram Stars (XTR). Usa /plan en @DuStreamGoBot, elige Pro Mensual o 15 Créditos y confirma la factura de Telegram. Tu cuenta se actualiza al instante.',
      },
      {
        question: '¿Cómo funciona el programa de referidos de DuStreamGo?',
        answer:
          'Usa /referral en @DuStreamGoBot para obtener tu enlace personal. Cuando un amigo se une y realiza su primer streaming válido o su primera compra con Stars, recibes créditos extra (con límite mensual; no modifica las ranuras simultáneas).',
      },
      {
        question: '¿Cómo canjeo un código promocional en @DuStreamGoBot?',
        answer:
          'Pulsa Canjear Código en el menú /start o escribe /redeem seguido de tu código (por ejemplo, /redeem DSG-XXXX-XXXX). Los códigos válidos añaden créditos o activan un pase al instante y expiran automáticamente al agotarse.',
      },
      {
        question: '¿Son permanentes los enlaces de streaming de DuStreamGo?',
        answer:
          'No. Por privacidad, cada enlace expira automáticamente tras su TTL (6 horas en Gratis o 7 días en Pro Mensual). También puedes consultar tus enlaces activos con /myfiles y revocarlos en cualquier momento con /revoke.',
      },
    ],
  },
  footer: {
    credit: 'Desarrollado bajo Duwebs',
    languagesTitle: 'Idiomas',
  },
};
