import type { SiteDictionary } from '../types';

export const ko: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — 텔레그램 파일 다이렉트 스트리밍 봇 (@DuStreamGoBot)',
    description:
      '텔레그램 동영상, 오디오, PDF 및 파일을 즉시 다이렉트 스트리밍 링크로 변환하세요. Chrome, Safari, VLC, MX 플레이어에서 다운로드 대기 없이 바로 재생할 수 있습니다.',
    freeOfferDesc: '최대 150 MB 파일, 6시간 링크 만료, 동시 스트림 1슬롯.',
    proOfferDesc: '무제한 링크 생성, 최대 2048 MB 파일, 7일 만료, 동시 스트림 3슬롯.',
    topupOfferDesc: '결제 주기 변경 없이 +15 스트림 크레딧 즉시 추가.',
  },
  nav: {
    howItWorks: '사용 방법',
    features: '주요 기능',
    pricing: '요금제',
    guide: 'VLC 가이드',
    faq: '자주 묻는 질문',
    cta: '@DuStreamGoBot 열기',
    languageLabel: '언어',
  },
  hero: {
    badge: '⚡ 텔레그램 파일 다이렉트 스트리밍 봇',
    h1: '텔레그램 파일을 즉시 스트리밍 — 다운로드 대기는 이제 그만',
    sub: 'DuStreamGo (@DuStreamGoBot)는 지원되는 텔레그램 동영상, 오디오, PDF 및 파일을 브라우저, Android, iOS, VLC에서 바로 재생 가능한 짧은 HTTPS 링크로 변환합니다.',
    primaryCta: '@DuStreamGoBot 열기',
    secondaryCta: '요금제 보기',
    meta: '디스크 저장 없음 • HTTP Range (206) 탐색 지원 • Pro 최대 2048 MB',
    mockStatus: '온라인',
    mockFileMeta: '184.5 MB • 동영상',
    mockReadyTitle: '⚡ DuStreamGo 링크 준비 완료',
    mockReadyMeta: '7일 후 만료 • 부드러운 탐색',
    mockStreamBtn: '▶ 스트리밍',
    mockDownloadBtn: '⬇ 다운로드',
  },
  howItWorks: {
    heading: '텔레그램 파일을 스트리밍 링크로 변환하는 3단계',
    sub: '복잡한 명령어 없이 파일을 전달하면 몇 초 만에 시청할 수 있습니다.',
    steps: [
      {
        title: '파일 전달하기',
        body: '동영상, 오디오, PDF, 이미지 또는 ZIP 파일을 텔레그램의 @DuStreamGoBot으로 전송하거나 전달하세요.',
      },
      {
        title: '짧은 링크 받기',
        body: '남은 할당량 및 만료 시간과 함께 암호화된 짧은 스트리밍 URL을 즉시 받습니다.',
      },
      {
        title: '즉시 재생 및 탐색',
        body: '다운로드 없이 브라우저에서 시청하거나 VLC, MX 플레이어에서 부드럽게 탐색하며 재생하세요.',
      },
    ],
  },
  features: {
    heading: 'DuStreamGo를 선택하는 이유',
    sub: '속도, 개인정보 보호, 안정성을 위해 설계된 텔레그램 동영상 스트리밍 전용 봇입니다.',
    items: [
      {
        title: '대기 없는 HTTP Range 탐색',
        body: '206 Partial Content를 완벽 지원하여 전체 파일을 버퍼링하지 않고 원하는 구간으로 즉시 이동할 수 있습니다.',
      },
      {
        title: '깔끔한 짧은 전용 링크',
        body: '긴 토큰 대신 HMAC 서명된 짧은 URL을 제공해 외부 플레이어에 쉽게 복사할 수 있습니다.',
      },
      {
        title: '멀티 디바이스 & VLC 지원',
        body: 'Android, iOS, Windows, macOS, 스마트 TV의 브라우저와 VLC, MX 플레이어에서 원활히 작동합니다.',
      },
      {
        title: '자동 만료 개인정보 보호',
        body: '서버 디스크에 영구 저장하지 않으며 TTL 후 자동 만료되고, /myfiles 및 /revoke로 언제든 취소할 수 있습니다.',
      },
      {
        title: '스마트 미디어 버튼',
        body: '동영상, 오디오, PDF, 이미지는 스트리밍 + 다운로드 버튼을, ZIP 압축 파일은 다운로드 버튼만 제공합니다.',
      },
      {
        title: '친구 초대 & 프로모션 코드',
        body: '/referral로 친구를 초대해 월간 보너스 크레딧을 받거나 /redeem으로 프로모션 코드를 즉시 사용하세요.',
      },
    ],
  },
  pricing: {
    heading: 'Telegram Stars 기반 심플 요금제',
    sub: '무료로 시작하고 대용량 파일이나 긴 유효 기간이 필요할 때 @DuStreamGoBot에서 업그레이드하세요.',
    free: {
      title: '무료 플랜',
      price: '0 Stars',
      unit: '/ 기본 크레딧',
      desc: '짧은 클립, 문서 및 빠른 미리보기 테스트에 적합합니다.',
      bullets: [
        '파일당 최대 150 MB',
        '6시간 링크 유효 기간 (TTL)',
        '동시 스트림 1슬롯',
        '표준 스트리밍 대기열',
      ],
      cta: '텔레그램에서 무료 체험',
    },
    pro: {
      badge: '★ 최고 인기',
      title: 'Pro 월간 패스',
      price: '250 Stars',
      unit: '/ 30일',
      desc: '대용량 1080p/4K 동영상과 여러 기기 스트리밍을 위한 최적의 선택.',
      bullets: [
        '무제한 링크 생성',
        '파일당 최대 2048 MB',
        '7일 링크 유효 기간 (TTL)',
        '동시 스트림 3슬롯',
        '우선 대기열 및 부드러운 탐색',
      ],
      cta: '@DuStreamGoBot에서 Pro 시작',
    },
    topup: {
      title: '충전 팩',
      price: '50 Stars',
      unit: '/ 1회 결제',
      desc: '현재 결제 주기를 변경하지 않고 추가 할당량을 즉시 확보하세요.',
      bullets: [
        '+15 스트림 크레딧 즉시 지급',
        '활성 플랜의 파일 크기 및 TTL 규칙 내 사용',
        '사용 전까지 만료되지 않음',
        'Stars 결제로 즉시 활성화',
      ],
      cta: '15 크레딧 충전',
    },
    note: '모든 결제는 @DuStreamGoBot 내부에서 Telegram Stars (XTR)로 진행됩니다. 문의는 /paysupport를 이용하세요.',
  },
  guide: {
    heading: '활용 사례 및 빠른 VLC 설정',
    sub: '휴대폰 저장 공간을 절약하면서도 텔레그램 미디어에 즉시 접근하세요.',
    cards: [
      {
        title: '긴 강의와 튜토리얼을 어디서나 시청',
        body: '1.5 GB 학습 영상을 텔레그램에서 다운로드하는 대신 @DuStreamGoBot으로 전달해 브라우저에서 바로 재생하세요. 기기 용량을 차지하지 않습니다.',
      },
      {
        title: 'VLC 또는 MX 플레이어에서 재생하기',
        body: '모바일 브라우저가 MKV나 HEVC 코덱을 지원하지 않을 경우 스트리밍 버튼의 URL을 복사해 VLC 또는 MX 플레이어의 네트워크 스트림에 붙여넣으세요.',
      },
    ],
  },
  faq: {
    heading: '자주 묻는 질문 (FAQ)',
    sub: '@DuStreamGoBot 사용법, 링크 만료 및 Telegram Stars에 대한 안내입니다.',
    items: [
      {
        question: '텔레그램 동영상을 다운로드하지 않고 보려면 어떻게 하나요?',
        answer:
          '지원되는 동영상을 텔레그램의 @DuStreamGoBot으로 전달하세요. 몇 초 안에 짧은 개인 스트리밍 링크가 생성되며, 브라우저나 VLC/MX 플레이어에서 저장 없이 바로 재생할 수 있습니다.',
      },
      {
        question: '@DuStreamGoBot 사용 방법은 무엇인가요?',
        answer:
          '텔레그램에서 @DuStreamGoBot을 열고 시작을 누른 뒤 동영상, 오디오, PDF, 이미지 또는 ZIP 파일을 보내세요. 재생 가능한 파일에는 스트리밍과 다운로드 버튼이 함께 제공됩니다.',
      },
      {
        question: 'Android, iOS, PC 및 VLC에서 모두 작동하나요?',
        answer:
          '네. HTTP Range (206 Partial Content)를 지원하는 표준 HTTPS 링크를 생성하므로 Android, iPhone, Windows, macOS 브라우저와 VLC, MX 플레이어에서 모두 작동합니다.',
      },
      {
        question: '최대 파일 크기와 링크 만료 시간은 어떻게 되나요?',
        answer:
          '무료 플랜은 파일당 최대 150 MB, 6시간 만료(TTL), 동시 스트림 1슬롯을 제공합니다. Pro 월간 패스는 최대 2048 MB, 7일 만료, 동시 스트림 3슬롯으로 확장됩니다.',
      },
      {
        question: '무료, Pro 월간(250 Stars), 충전 팩(50 Stars)의 차이는 무엇인가요?',
        answer:
          '무료는 150 MB·6시간·1슬롯 테스트용이며, Pro 월간(250 Stars)은 무제한 링크·2048 MB·7일·3슬롯을 제공합니다. 충전 팩(50 Stars)은 결제 주기 변경 없이 15 크레딧을 즉시 추가합니다.',
      },
      {
        question: 'Telegram Stars 결제는 어떻게 이루어지나요?',
        answer:
          '@DuStreamGoBot 내 /plan 명령에서 원하는 상품을 선택하고 Telegram 기본 Stars (XTR) 결제창에서 승인하면 즉시 적용됩니다.',
      },
      {
        question: '친구 초대(리퍼럴) 프로그램은 어떻게 작동하나요?',
        answer:
          '/referral 명령으로 개인 초대 링크를 받을 수 있습니다. 초대한 친구가 첫 스트리밍 또는 첫 Stars 결제를 완료하면 월간 한도 내에서 보너스 크레딧이 지급됩니다(동시 슬롯 수는 변경되지 않음).',
      },
      {
        question: '프로모션 코드는 어떻게 사용하나요?',
        answer:
          '/start 메뉴의 Redeem Code를 누르거나 /redeem DSG-XXXX-XXXX 형식으로 입력하면 크레딧 또는 패스가 즉시 적용됩니다.',
      },
      {
        question: '생성된 스트리밍 링크는 영구적인가요?',
        answer:
          '아니요. 보안을 위해 무료는 6시간, Pro는 7일 후 자동 만료되며 /myfiles 및 /revoke로 언제든 즉시 폐기할 수 있습니다.',
      },
    ],
  },
  footer: {
    credit: 'Built under Duwebs',
    languagesTitle: '언어',
  },
};
