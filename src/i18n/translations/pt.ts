import type { SiteDictionary } from '../types';

export const pt: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — Bot do Telegram para Links Diretos de Streaming (@DuStreamGoBot)',
    description:
      'Converta vídeos, áudios, PDFs e arquivos do Telegram em links diretos de streaming. Assista a vídeos do Telegram sem baixar no Chrome, Safari, VLC ou MX Player.',
    freeOfferDesc: 'Tamanho máximo de 150 MB, validade de 6 horas e 1 transmissão simultânea.',
    proOfferDesc: 'Links ilimitados, até 2048 MB por arquivo, validade de 7 dias e 3 transmissões simultâneas.',
    topupOfferDesc: '+15 créditos de streaming na hora sem alterar seu ciclo de cobrança.',
  },
  nav: {
    howItWorks: 'Como Funciona',
    features: 'Recursos',
    pricing: 'Planos',
    guide: 'Guia VLC',
    faq: 'FAQ',
    cta: 'Abrir @DuStreamGoBot',
    languageLabel: 'Idioma',
  },
  hero: {
    badge: '⚡ Bot do Telegram de Arquivo para Streaming Direto',
    h1: 'Assista Arquivos do Telegram na Hora — Sem Esperar Downloads',
    sub: 'DuStreamGo (@DuStreamGoBot) transforma vídeos, áudios, PDFs e arquivos compatíveis do Telegram em links HTTPS curtos e limpos para navegador, Android, iOS e VLC.',
    primaryCta: 'Abrir @DuStreamGoBot',
    secondaryCta: 'Ver Planos',
    meta: 'Zero armazenamento em disco • Busca HTTP Range (206) • Até 2048 MB no Pro',
    mockStatus: 'online',
    mockFileMeta: '184,5 MB • Vídeo',
    mockReadyTitle: '⚡ Link DuStreamGo Pronto',
    mockReadyMeta: 'Expira em 7d • Avanço fluido',
    mockStreamBtn: '▶ Assistir',
    mockDownloadBtn: '⬇ Baixar',
  },
  howItWorks: {
    heading: 'Como Converter Qualquer Arquivo do Telegram em Link de Streaming',
    sub: 'Sem comandos difíceis. Encaminhe sua mídia e comece a assistir em segundos.',
    steps: [
      {
        title: 'Encaminhe Qualquer Arquivo',
        body: 'Envie ou encaminhe um vídeo, áudio, PDF, imagem ou arquivo ZIP diretamente para @DuStreamGoBot no Telegram.',
      },
      {
        title: 'Receba um Link Curto',
        body: 'Receba na hora uma URL curta e criptografada junto com sua cota restante e o prazo de expiração.',
      },
      {
        title: 'Assista e Avance na Hora',
        body: 'Assista a vídeos do Telegram sem baixar no navegador ou abra o link no VLC ou MX Player.',
      },
    ],
  },
  features: {
    heading: 'Por Que Escolher o DuStreamGo',
    sub: 'Projetado como um bot dedicado de streaming no Telegram com foco em velocidade, privacidade e estabilidade.',
    items: [
      {
        title: 'Busca Instantânea HTTP Range',
        body: 'Suporte completo a 206 Partial Content para pular para qualquer minuto sem esperar o carregamento total.',
      },
      {
        title: 'Links Curtos e Limpos',
        body: 'URLs compactas assinadas com HMAC substituem tokens longos para facilitar o uso em players externos.',
      },
      {
        title: 'Multi-Dispositivos e VLC',
        body: 'Funciona em Android, iOS, Windows, macOS e Smart TVs via navegador, VLC ou MX Player.',
      },
      {
        title: 'Privacidade e Expiração Automática',
        body: 'Sem gravação permanente em disco, expiração automática por TTL e revogação rápida com /myfiles e /revoke.',
      },
      {
        title: 'Botões Inteligentes por Mídia',
        body: 'Vídeos, áudios, PDFs e imagens exibem Assistir e Baixar; arquivos ZIP exibem apenas Baixar.',
      },
      {
        title: 'Indicações e Códigos Promo',
        body: 'Ganhe créditos mensais com /referral quando amigos fizerem o primeiro stream ou compra, ou resgate códigos com /redeem.',
      },
    ],
  },
  pricing: {
    heading: 'Planos Simples com Telegram Stars',
    sub: 'Comece grátis e faça upgrade dentro do @DuStreamGoBot quando precisar de arquivos maiores.',
    free: {
      title: 'Plano Grátis',
      price: '0 Stars',
      unit: '/ créditos iniciais',
      desc: 'Ideal para testar clipes curtos, documentos e prévias rápidas.',
      bullets: [
        'Até 150 MB por arquivo',
        'Expiração do link em 6 horas (TTL)',
        '1 transmissão simultânea ativa',
        'Fila padrão de streaming',
      ],
      cta: 'Testar Grátis no Telegram',
    },
    pro: {
      badge: '★ Melhor Custo-Benefício',
      title: 'Pro Mensal',
      price: '250 Stars',
      unit: '/ 30 dias',
      desc: 'Feito para vídeos grandes em 1080p/4K e streaming em vários dispositivos.',
      bullets: [
        'Geração ilimitada de links',
        'Até 2048 MB por arquivo',
        'Expiração do link em 7 dias (TTL)',
        '3 transmissões simultâneas ativas',
        'Fila prioritária e avanço fluido',
      ],
      cta: 'Assinar Pro no @DuStreamGoBot',
    },
    topup: {
      title: 'Pacote Recarga',
      price: '50 Stars',
      unit: '/ pagamento único',
      desc: 'Cota extra na hora sem alterar seu ciclo de cobrança atual.',
      bullets: [
        '+15 créditos de streaming instantâneos',
        'Funciona dentro das regras de tamanho e TTL do plano ativo',
        'Não expira antes do uso',
        'Ativação imediata via Stars',
      ],
      cta: 'Desbloquear 15 Créditos',
    },
    note: 'Todos os pagamentos usam Telegram Stars (XTR) diretamente no @DuStreamGoBot. Precisa de ajuda? Use /paysupport.',
  },
  guide: {
    heading: 'Casos de Uso e Configuração Rápida no VLC',
    sub: 'Economize gigabytes de espaço no celular mantendo acesso imediato às suas mídias do Telegram.',
    cards: [
      {
        title: 'Assista Aulas Longas e Tutoriais em Qualquer Lugar',
        body: 'Em vez de esperar baixar um vídeo de 1,5 GB no Telegram, encaminhe para o @DuStreamGoBot e abra o link no navegador sem lotar a memória do aparelho.',
      },
      {
        title: 'Reproduza Arquivos do Telegram no VLC ou MX Player',
        body: 'Para vídeos MKV ou HEVC que o navegador móvel não reproduz, copie a URL do botão Assistir e cole em Transmissão de Rede no VLC ou MX Player.',
      },
    ],
  },
  faq: {
    heading: 'Perguntas Frequentes',
    sub: 'Tudo sobre o @DuStreamGoBot, validade dos links e Telegram Stars.',
    items: [
      {
        question: 'Como assistir a um vídeo do Telegram sem baixar antes?',
        answer:
          'Encaminhe qualquer vídeo compatível para o @DuStreamGoBot no Telegram. Em segundos você recebe um link curto privado para reproduzir no navegador, VLC ou MX Player.',
      },
      {
        question: 'Como usar o @DuStreamGoBot para gerar um link de streaming?',
        answer:
          'Abra o @DuStreamGoBot, toque em Iniciar e encaminhe um vídeo, áudio, PDF, imagem ou ZIP. Mídias reproduzíveis mostram Assistir e Baixar; arquivos compactados mostram Baixar.',
      },
      {
        question: 'O DuStreamGo funciona no Android, iOS, PC e VLC?',
        answer:
          'Sim. Os links HTTPS suportam HTTP Range (206 Partial Content) e funcionam em navegadores Android, iPhone, Windows, macOS, além de VLC e MX Player.',
      },
      {
        question: 'Qual é o tamanho máximo de arquivo e tempo de expiração?',
        answer:
          'No plano Grátis, o limite é 150 MB, expiração de 6 horas (TTL) e 1 transmissão simultânea. No Pro Mensal, sobe para 2048 MB, 7 dias de validade e 3 transmissões simultâneas.',
      },
      {
        question: 'Qual a diferença entre Grátis, Pro Mensal (250 Stars) e Pacote Recarga (50 Stars)?',
        answer:
          'Grátis serve para testes (150 MB, 6h, 1 slot). Pro Mensal (250 Stars) oferece links ilimitados até 2048 MB, 7 dias e 3 slots. O Pacote Recarga (50 Stars) adiciona +15 créditos sem mudar seu plano.',
      },
      {
        question: 'Como funcionam os pagamentos com Telegram Stars?',
        answer:
          'Todas as compras são feitas nativamente via Telegram Stars (XTR) pelo comando /plan no @DuStreamGoBot e ativadas imediatamente.',
      },
      {
        question: 'Como funciona o programa de indicações?',
        answer:
          'Use /referral no @DuStreamGoBot para obter seu link de convite. Quando um amigo faz o primeiro stream válido ou primeira compra Stars, você ganha créditos bônus (com limite mensal e sem alterar slots simultâneos).',
      },
      {
        question: 'Como resgatar um código promocional?',
        answer:
          'Toque em Redeem Code ou envie /redeem seguido do código (ex.: /redeem DSG-XXXX-XXXX) para aplicar os créditos ou passe na hora.',
      },
      {
        question: 'Os links do DuStreamGo são permanentes?',
        answer:
          'Não. Cada link expira automaticamente após seu TTL (6 horas no Grátis, 7 dias no Pro) e pode ser revogado a qualquer momento com /myfiles ou /revoke.',
      },
    ],
  },
  footer: {
    credit: 'Desenvolvido sob Duwebs',
    languagesTitle: 'Idiomas',
  },
};
