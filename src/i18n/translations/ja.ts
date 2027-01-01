import type { SiteDictionary } from '../types';

export const ja: SiteDictionary = {
  seo: {
    title: 'DuStreamGo — Telegramファイルを即座にダイレクトストリーミング (@DuStreamGoBot)',
    description:
      'Telegramの動画・音声・PDF・ファイルを瞬時にダイレクト再生リンクへ変換。ダウンロード待ちなしでChrome、Safari、VLC、MX Playerで視聴できます。',
    freeOfferDesc: '最大150 MB、リンク有効期限6時間、同時再生1スロット。',
    proOfferDesc: 'リンク生成無制限、最大2048 MB、有効期限7日間、同時再生3スロット。',
    topupOfferDesc: '請求サイクルを変えずに15クレジットを即時追加。',
  },
  nav: {
    howItWorks: '使い方',
    features: '特徴',
    pricing: '料金プラン',
    guide: 'VLCガイド',
    faq: 'よくある質問',
    cta: '@DuStreamGoBotを開く',
    languageLabel: '言語',
  },
  hero: {
    badge: '⚡ Telegram ファイル・ダイレクトストリーム Bot',
    h1: 'Telegramのファイルを即座に再生 — ダウンロード待ちは不要',
    sub: 'DuStreamGo (@DuStreamGoBot) は、Telegramの動画・音声・PDF・ファイルをブラウザやAndroid、iOS、VLCでそのまま再生できる短いHTTPSリンクへ変換する高速Botです。',
    primaryCta: '@DuStreamGoBotを開く',
    secondaryCta: 'プランを見る',
    meta: 'ディスク保存ゼロ • HTTP Range (206) シーク対応 • Proで最大2048 MB',
    mockStatus: 'オンライン',
    mockFileMeta: '184.5 MB • 動画',
    mockReadyTitle: '⚡ リンク生成完了',
    mockReadyMeta: '有効期限7日間 • スムーズシーク',
    mockStreamBtn: '▶ ストリーム',
    mockDownloadBtn: '⬇ ダウンロード',
  },
  howItWorks: {
    heading: 'Telegramファイルをストリームリンクに変換する3ステップ',
    sub: '難しいコマンドは不要。ファイルを転送するだけで数秒で視聴できます。',
    steps: [
      {
        title: 'ファイルを転送',
        body: '動画、音声、PDF、画像、ZIPファイルをTelegram上の@DuStreamGoBotへ送信または転送します。',
      },
      {
        title: '短縮リンクを取得',
        body: '署名付きの安全な短縮URLと、残りクレジット数・有効期限が即座に返信されます。',
      },
      {
        title: 'そのまま再生・シーク',
        body: 'ダウンロードせずにブラウザで視聴するか、VLC・MX Playerで快適にシーク再生できます。',
      },
    ],
  },
  features: {
    heading: 'DuStreamGoが選ばれる理由',
    sub: '速度・プライバシー・安定性を重視して設計されたTelegram動画ストリーミングBotです。',
    items: [
      {
        title: '待ち時間ゼロのHTTP Rangeシーク',
        body: '206 Partial Contentに完全対応し、ファイル全体の読み込みを待たずに好きな再生位置へすぐ移動できます。',
      },
      {
        title: 'クリーンな短縮ブランドリンク',
        body: '長いトークンを排除したコンパクトなHMAC署名付きURLにより、外部プレーヤーへのコピーも簡単です。',
      },
      {
        title: 'マルチデバイス & VLC対応',
        body: 'Android、iOS、Windows、macOS、スマートTVの標準ブラウザやVLC、MX Playerで動作します。',
      },
      {
        title: '自動期限切れによるプライバシー保護',
        body: 'サーバーディスクへの恒久保存は行わず、期限切れで自動失効。/myfiles と /revoke でいつでも無効化できます。',
      },
      {
        title: 'スマートな操作ボタン',
        body: '動画・音声・PDF・画像には再生とダウンロードの両方を表示し、ZIPなどの圧縮ファイルにはダウンロードのみ表示します。',
      },
      {
        title: '紹介ボーナス & コード引き換え',
        body: '友達の初回再生やStars購入で月間ボーナスクレジットを獲得（/referral）。プロモコードも /redeem で即適用できます。',
      },
    ],
  },
  pricing: {
    heading: 'Telegram Starsで使えるシンプル料金プラン',
    sub: '無料で試して、大容量ファイルや長期リンクが必要な時に@DuStreamGoBot内でアップグレードできます。',
    free: {
      title: '無料プラン',
      price: '0 Stars',
      unit: '/ 初回クレジット',
      desc: '短い動画やドキュメントのテスト再生に最適です。',
      bullets: [
        '最大ファイルサイズ 150 MB',
        'リンク有効期限 6時間 (TTL)',
        '同時ストリーム 1スロット',
        '標準ストリーミングキュー',
      ],
      cta: 'Telegramで無料体験',
    },
    pro: {
      badge: '★ 一番人気',
      title: 'Pro 月額プラン',
      price: '250 Stars',
      unit: '/ 30日間',
      desc: '大容量1080p/4K動画や複数端末での快適な視聴に最適。',
      bullets: [
        'リンク生成 無制限',
        '最大ファイルサイズ 2048 MB',
        'リンク有効期限 7日間 (TTL)',
        '同時ストリーム 3スロット',
        '優先キュー & 高速シーク',
      ],
      cta: '@DuStreamGoBotでProを購入',
    },
    topup: {
      title: '追加クレジットパック',
      price: '50 Stars',
      unit: '/ 1回購入',
      desc: '現在のプラン周期を変えずにクレジットだけを即時追加できます。',
      bullets: [
        '+15 ストリームクレジット即時付与',
        '現在のプランのサイズ・TTL上限内で利用可能',
        '使用するまで失効なし',
        'Stars決済で即時反映',
      ],
      cta: '15クレジットを追加',
    },
    note: 'お支払いはすべて@DuStreamGoBot内のTelegram Stars (XTR) で完結します。サポートは /paysupport をご利用ください。',
  },
  guide: {
    heading: '活用シーンとVLCプレーヤー設定ガイド',
    sub: 'スマホの空き容量を圧迫せずに、Telegram内の大容量メディアへ即アクセス。',
    cards: [
      {
        title: '長時間の講義やチュートリアルをどこでも視聴',
        body: '1.5 GBの学習動画をTelegram内でダウンロードする代わりに、@DuStreamGoBotへ転送してブラウザで開くだけ。端末のストレージを消費せずにチャプター移動もスムーズです。',
      },
      {
        title: 'VLCやMX Playerでの再生方法',
        body: 'MKVやHEVCなどブラウザが未対応の形式は、Telegramの「Stream」ボタンを長押ししてURLをコピーし、VLCまたはMX Playerの「ネットワークストリーム」に貼り付けて再生してください。',
      },
    ],
  },
  faq: {
    heading: 'よくある質問 (FAQ)',
    sub: '@DuStreamGoBotの使い方、有効期限、Telegram Starsについての詳細です。',
    items: [
      {
        question: 'Telegramの動画をダウンロードせずに視聴するには？',
        answer:
          '対応動画をTelegramの@DuStreamGoBotに転送するだけで、数秒以内に専用の短縮ストリームリンクが届きます。端末に保存せずブラウザやVLC・MX Playerでそのまま再生できます。',
      },
      {
        question: '@DuStreamGoBotの基本的な使い方は？',
        answer:
          '@DuStreamGoBotを開いて「Start」を押し、動画・音声・PDF・画像・ZIPファイルをチャットへ転送してください。再生可能なファイルにはストリームとダウンロードの両ボタンが表示されます。',
      },
      {
        question: 'Android、iOS、PC、VLCに対応していますか？',
        answer:
          'はい。HTTP Range (206 Partial Content) 対応の標準HTTPSリンクを発行するため、Android・iPhone・Windows・macOSのブラウザやVLC・MX Playerで広く利用できます。',
      },
      {
        question: '最大ファイルサイズとリンクの有効期限は？',
        answer:
          '無料プランは最大150 MB・有効期限6時間・同時再生1スロットです。Pro月額プランでは最大2048 MB・有効期限7日間・同時再生3スロットへ拡張されます。',
      },
      {
        question: '無料・Pro月額(250 Stars)・追加パック(50 Stars)の違いは？',
        answer:
          '無料プランは150 MB・6時間期限のお試し用、Pro月額(250 Stars)は無制限リンク・2048 MB・7日間期限・3スロット対応の主力プラン、追加パック(50 Stars)は契約周期を変えずに15クレジットを追加するパックです。',
      },
      {
        question: 'Telegram Starsでの支払い方法は？',
        answer:
          '@DuStreamGoBot内で /plan を開き、Pro月額または15クレジットパックを選択してTelegram標準のStars (XTR) 決済画面で承認するだけで即時反映されます。',
      },
      {
        question: '紹介プログラム（リファラル）の仕組みは？',
        answer:
          '/referral で専用招待リンクを取得できます。招待した友人が初回ストリームまたは初回Stars購入を完了すると、月間上限内でボーナスクレジットが付与されます（同時スロット数は増加しません）。',
      },
      {
        question: 'プロモコードの引き換え方法は？',
        answer:
          '/start メニューの「Redeem Code」または /redeem DSG-XXXX-XXXX の形式で送信してください。有効なコードは即座にアカウントへ反映され、使用上限到達で自動失効します。',
      },
      {
        question: '生成されたリンクは永久に有効ですか？',
        answer:
          'いいえ。プライバシー保護のため、無料は6時間、Pro月額は7日間で自動失効します。/myfiles で有効なリンク一覧を確認し、/revoke で即座に無効化も可能です。',
      },
    ],
  },
  footer: {
    credit: 'Built under Duwebs',
    languagesTitle: '言語',
  },
};
