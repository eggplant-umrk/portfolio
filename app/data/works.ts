// ＝＝＝ Selected Works のデータ（並び順・文章・画像・リンク先。トップページの作品カードに渡す） ＝＝＝
export type Work = {
  ref: string;
  title: string;
  // 日本語の作品名を折り返してよい位置で区切ったもの（任意）。あるときは、カードの見出しがこの区切りでだけ折り返す
  titleParts?: string[];
  award: string;
  // 受賞の行で、途中で切らない言葉（任意）。あるときは、この言葉を inline-block にして、言葉の途中で折り返さないようにする（文は award のまま）
  awardKeep?: string[];
  description: string;
  tech: string[];
  image: { src: string; alt: string };
  href: string | null;
};

export const worksData: Work[] = [
  {
    ref: "U101",
    title: "TSUNAGU",
    award: "THE HACK 2026 東海予選1位通過 → 本選 デジタルフォルン賞・副大賞 受賞",
    awardKeep: ["THE HACK 2026", "東海予選1位通過", "本選", "デジタルフォルン賞・", "副大賞", "受賞"],
    description:
      "「通信が途絶えても、現場の状況は途絶えない」——災害時の避難所状況を収集・可視化するOffline First型の報告プラットフォーム。通信断時はLoRaで最低限の状況を本部へ届けます。",
    tech: ["React 19", "Vite (PWA)", "FastAPI", "Python", "PostgreSQL", "GitHub Actions", "LoRa (920MHz)"],
    image: { src: "/tsunagu-hero.png", alt: "TSUNAGU メインビジュアル" },
    href: "/tsunagu",
  },
  {
    ref: "U102",
    title: "KOKUDO",
    award: "100Program 優秀インタビュー賞・オーディエンス賞 受賞 ／ Google Play で公開中",
    awardKeep: ["100Program", "優秀インタビュー賞・", "オーディエンス賞", "受賞", "Google Play で公開中"],
    description:
      "実際に走った距離を全国の国道に重ね、キャラクターとともに目標期日までの完走を目指す、ランニング・ウォーキング記録アプリです。",
    tech: ["Flutter (Dart)", "SQLite", "Firebase Authentication", "Cloud Firestore", "GitHub Actions", "Remotion"],
    image: { src: "/KOKUDO_feature_a.png", alt: "KOKUDO メインビジュアル" },
    href: "/kokudo",
  },
  {
    ref: "U103",
    title: "TrailDrop",
    award: "HACK STAGE 3 最優秀賞受賞",
    awardKeep: ["HACK STAGE 3", "最優秀賞受賞"],
    description:
      "目的地へ向かう旅行者のルートと通過時間から、その途中で受け取れる地域の商品を見つけ、予約・受取までをつなげるサービス。旅行者は出発地・目的地・出発時間を入力すると、ルート上の地域商品を確認でき、予約後に発行されるQRコードを使って道の駅などの無人受取ロッカーで商品を受け取れる。「わざわざ寄る」のではなく「通り道だから寄れる」ことで、いつもの旅に地域との接点をつくることを目指す。",
    tech: ["React 18", "Vite", "Tailwind CSS", "FastAPI", "Supabase", "Google Routes API", "qrcode.react", "jsQR", "GitHub Actions", "Render"],
    image: { src: "/traildrop-hero.png", alt: "TrailDrop メインビジュアル" },
    href: "/traildrop",
  },
  {
    ref: "U104",
    title: "muscloop",
    award: "SysHack 2026 CyberAgent賞",
    awardKeep: ["SysHack 2026", "CyberAgent賞"],
    description:
      "10〜20代の若年層をターゲットにした、モチベーションを維持するための新感覚フィットネスサポートアプリ。今後はApple Developer Programに登録し、HealthKitと連携した本格的なヘルスケアデータ取得を実装予定です。",
    tech: ["React Native (Expo)", "TypeScript", "Expo Router"],
    image: { src: "/muscloop.webp", alt: "muscloop Pamphlet" },
    href: "/muscloop",
  },
  {
    ref: "U105",
    title: "branchat",
    award: "Google AI Challenge・デプロイナウコンテスト 応募中 ／ 個人開発",
    awardKeep: ["Google AI Challenge・", "デプロイナウコンテスト", "応募中", "個人開発"],
    description:
      "Slackの代わりに使える、決まったことが流れないチャット。話題ごとに話し合いを分け、AIが作った「決定・やること・保留」の下書きを人が確かめて反映すると、チームの「決まったことの一覧」に残ります。",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini API", "Playwright", "GitHub Actions", "ロリポップ！デプロイナウ"],
    image: { src: "/branchat-hero.webp", alt: "branchat メインビジュアル" },
    href: "/branchat",
  },
  {
    ref: "U106",
    title: "チャレンジ掲示板",
    titleParts: ["チャレンジ", "掲示板"],
    award: "個人開発",
    description:
      "ハッカソンやインターンの締切を毎朝集めて、近い順に1つの画面に並べる掲示板。締切の種類を記号で分け、友だちにはURLだけで見せられます。",
    tech: ["PWA", "Vercel", "Python", "GitHub"],
    image: { src: "/challenge-board-hero.png", alt: "チャレンジ掲示板 メインビジュアル" },
    href: "/challenge-board",
  },
];
