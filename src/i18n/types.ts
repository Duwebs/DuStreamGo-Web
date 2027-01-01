export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteDictionary {
  seo: {
    title: string;
    description: string;
    freeOfferDesc: string;
    proOfferDesc: string;
    topupOfferDesc: string;
  };
  nav: {
    howItWorks: string;
    features: string;
    pricing: string;
    guide: string;
    faq: string;
    cta: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    h1: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    meta: string;
    mockStatus: string;
    mockFileMeta: string;
    mockReadyTitle: string;
    mockReadyMeta: string;
    mockStreamBtn: string;
    mockDownloadBtn: string;
  };
  howItWorks: {
    heading: string;
    sub: string;
    steps: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string }
    ];
  };
  features: {
    heading: string;
    sub: string;
    items: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string }
    ];
  };
  pricing: {
    heading: string;
    sub: string;
    free: {
      title: string;
      price: string;
      unit: string;
      desc: string;
      bullets: string[];
      cta: string;
    };
    pro: {
      badge: string;
      title: string;
      price: string;
      unit: string;
      desc: string;
      bullets: string[];
      cta: string;
    };
    topup: {
      title: string;
      price: string;
      unit: string;
      desc: string;
      bullets: string[];
      cta: string;
    };
    note: string;
  };
  guide: {
    heading: string;
    sub: string;
    cards: [
      { title: string; body: string },
      { title: string; body: string }
    ];
  };
  faq: {
    heading: string;
    sub: string;
    items: FaqItem[];
  };
  footer: {
    credit: string;
    languagesTitle: string;
  };
}
