import Image from "next/image";
import BoardSwitch from "../components/BoardSwitch";
import { workMetadata, workJsonLd } from "../lib/seo";
import type { CSSProperties } from "react";
import Link from "next/link";
import ContactLinks, { ContactIcon } from "../components/ContactLinks";
import RevealInit from "../components/RevealInit";
import YouTubeEmbed from "../components/YouTubeEmbed";

// Google Play に掲載しているスクリーンショット（public/kokudo-screen-1〜4.webp）
const screens = [1, 2, 3, 4].map((n) => ({ src: `/kokudo-screen-${n}.webp`, alt: `KOKUDO アプリ画面 ${n}` }));

// 100Program 発表資料のスライド（public/kokudo-slide-*.webp）
const slides = [
  { src: "/kokudo-slide-01.webp", alt: "発表資料 表紙", caption: "表紙" },
  { src: "/kokudo-slide-04.webp", alt: "発表資料 課題", caption: "課題" },
  { src: "/kokudo-slide-07.webp", alt: "発表資料 解決策", caption: "解決策" },
  { src: "/kokudo-slide-10.webp", alt: "発表資料 成果と展望", caption: "成果と展望" },
];

const features = [
  "GPS でランニング・ウォーキングの距離を計測（画面を消しても計測を継続）",
  "目標期日から逆算して、1日あたりに必要な距離を示す完走ナビ",
  "全国 459 路線の国道から挑戦する路線を選択（切り替えても進捗は保持）",
  "走破状況を色分けで表示する国道の地図コレクション",
  "カレンダー形式の走行履歴と、トレッドミル用の手動入力",
  "完走時の演出と、完走記録のシェア画像",
  "位置情報は距離の計算にだけ使い、走行経路は保存・送信しない",
];

const techStack = ["Flutter (Dart)", "SQLite", "Firebase Authentication", "Cloud Firestore", "GitHub Actions", "Remotion"];

// 検索向け: title「作品名 | 梅澤 陸 (Riku Umezawa)」、description は Overview の最初の 1 文、canonical / og / twitter
const work = {
  name: "KOKUDO",
  description: "実際に走った距離を全国の国道の区間に換算し、国道を一本ずつ走破していくランニング・ウォーキング記録アプリです。",
  path: "/kokudo",
};
export const metadata = workMetadata(work);
// 構造化データ（CreativeWork）。実行されないスクリプトなので CSP の script-src には影響しない
const jsonLd = workJsonLd(work);

export default function KokudoDetail() {
  return (
    <main className="min-h-screen-dvh bg-board text-silk flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* 表示域に入ったら現れる要素の監視（描画はしない） */}
      <RevealInit />

      {/* ＝＝＝ ヘッダー（上部の戻るリンク） ＝＝＝ */}
      <nav className="w-full px-8 md:px-24 py-8 max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center max-lg:min-h-11 text-sm font-bold text-silk-muted hover:text-silk active:text-silk transition-colors">
          ← Back to Home
        </Link>
      </nav>

      {/* ＝＝＝ タイトル＆メインビジュアル ＝＝＝ */}
      <header className="w-full px-8 md:px-24 max-w-7xl mx-auto mt-8 mb-16">
        <div className="reveal reveal-detail-in" data-reveal-margin="0px">
          <span className="text-sm max-md:text-[15px] font-bold text-accent tracking-wider mb-4 block">
            100Program 優秀インタビュー賞・オーディエンス賞 受賞
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-silk">
            KOKUDO
          </h1>
          <p className="text-xl text-silk-soft max-w-2xl leading-relaxed mb-4">
            走った道が、日本地図になっていく。
          </p>
          <p className="font-mono text-[12px] tracking-[0.1em] text-silk-label mb-12">
            100Program 第10期（2026夏期） ／ 開発期間 2026年8月〜2026年10月 ／ 3人チーム ／ Google Play で公開中
          </p>
        </div>

        <div className="reveal reveal-detail-in w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center aspect-video relative p-8" data-reveal-margin="0px" style={{ transitionDelay: "0.2s", "--y": "30px" } as CSSProperties}>
          <Image
            src="/KOKUDO_feature_a.png"
            alt="KOKUDO メインビジュアル"
            fill
            priority
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-contain p-4"
          />
        </div>
      </header>

      {/* ＝＝＝ プロジェクト詳細 ＝＝＝ */}
      <article className="w-full px-8 md:px-24 max-w-4xl mx-auto space-y-24 flex-grow">

        {/* 1. プロジェクト概要 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Overview
          </h2>
          <div className="prose prose-lg text-silk-soft font-noto leading-relaxed space-y-6">
            <p>
              実際に走った距離を全国の国道の区間に換算し、国道を一本ずつ走破していくランニング・ウォーキング記録アプリです。ランニングが三日坊主になりやすいという課題に対し、走った距離が日本地図の上で進んでいく体験と、目標期日から逆算して必要な距離を示すナビで、続けるきっかけをつくります。広告やアプリ内課金はなく、Google アカウントでクラウド同期できます。
            </p>
          </div>
          <h3 className="text-lg font-bold text-silk mt-10 mb-4">主な機能</h3>
          <ul className="list-disc list-inside text-silk-soft font-noto leading-relaxed space-y-2">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        {/* 2. チーム開発と役割（役割と人数） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Team & Roles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">PM・インフラ</h3>
              <p className="text-silk-soft">
                1人（私）。GitHub の運用ルールと CI を整え、チームの PR を確認してマージ。Firebase の設定とセキュリティルール、デモ動画・発表資料、Android の署名から Google Play への公開までを担当
              </p>
            </div>
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">フロント実装</h3>
              <p className="text-silk-soft">1人</p>
            </div>
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">データ整理・Firebase 認証</h3>
              <p className="text-silk-soft">1人</p>
            </div>
          </div>
        </section>

        {/* 3. システム構成 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Architecture & Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {techStack.map((tech) => (
              <span key={tech} className="font-mono text-[12px] text-silk-muted border border-line rounded-[3px] px-2 py-1">
                {tech}
              </span>
            ))}
          </div>
          <p className="text-silk-soft font-noto leading-relaxed mb-8">
            アプリは Flutter で作り、GPS で測った距離と進み具合を端末内の SQLite に保存して、Google でログインすると Cloud Firestore に同期します。国道の形は GeoJSON としてアプリに同梱し、地図は MapLibre GL で国土地理院のベクトルタイルを表示します。GitHub Actions で解析とテストを実行し、Android 版は Google Play で公開しています。デモ動画は Remotion で作りました。
          </p>
          {/* スマホ幅では図の文字が小さくなるので、押すと原寸の画像（public/kokudo-architecture.png）を別のタブで開く */}
          <a href="/kokudo-architecture.png" target="_blank" rel="noopener noreferrer" className="block bg-board-outer p-4 md:p-8 rounded-2xl border border-line shadow-sm">
            <Image
              src="/kokudo-architecture.png"
              alt="KOKUDO の構成図。利用者のスマホの中で、GPS で測った距離を Flutter のアプリが SQLite に保存し、地図は MapLibre GL で国土地理院のタイルと同梱した国道のデータを表示する。Google でログインすると Firebase の Cloud Firestore に同期する。GitHub Actions で解析とテストをして、Android アプリを Google Play で公開し、利用者がインストールする"
              width={2016}
              height={2010}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="w-full h-auto object-contain rounded-xl"
            />
          </a>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            図を押すと、大きく表示します。
          </p>
        </section>

        {/* 4. アプリ画面（Google Play のスクリーンショット） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Screens
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {screens.map((s) => (
              <div key={s.src} className="rounded-2xl overflow-hidden border border-line bg-board-outer shadow-sm">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={1080}
                  height={1920}
                  sizes="(min-width: 768px) 160px, 45vw"
                  className="w-full h-auto"
                />
              </div>
            ))}
          </div>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            Google Play に掲載しているアプリ画面
          </p>
        </section>

        {/* 5. 今後の展望 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Next Steps
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed">
            iOS 版のリリースを控えています。
          </p>
        </section>

        {/* 基準（チャレンジ掲示板）にない節: デモ動画 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Demo
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed mb-8">
            実際の操作画面は、こちらのデモ動画でご覧いただけます。
          </p>
          <div className="w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer aspect-video relative">
            <YouTubeEmbed id="9TRUro-0go0" title="KOKUDO Demo" />
          </div>
        </section>

        {/* 基準にない節: 発表資料 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Pitch - 100Program 発表資料より
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {slides.map((s) => (
              <figure key={s.src} className="m-0">
                <div className="rounded-2xl overflow-hidden border border-line bg-board-outer shadow-sm">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={1600}
                    height={900}
                    sizes="(min-width: 640px) 340px, 100vw"
                    className="w-full h-auto"
                  />
                </div>
                <figcaption className="font-mono text-[11px] max-lg:text-[12px] tracking-[0.12em] text-silk-label mt-2 text-center">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 基準にない節: 振り返り */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Reflections - 初めての PM を終えて
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed">
            これまでは毎回サークルの同じメンバーで開発していましたが、KOKUDO は初めて一緒に開発するメンバーとのチームで、自分にとっても初めての PM でした。慣れない PM としてチームの PR を確認していく中で、特にコードレビューに苦労しました。
          </p>
        </section>

        {/* 6. リンク（Google Play で公開しているので、Google Play を先に・目立つ形で置く） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <div className="bg-board-outer border border-line rounded-3xl p-8 md:p-12 shadow-sm flex flex-col items-center text-center">
            <h2 className="text-2xl md:text-3xl font-black mb-8 text-silk tracking-tight">
              Explore the Code
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.zerotomedapp.KOKUDO"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-silk text-board px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-md"
              >
                Google Play で見る
              </a>
              <a
                href="https://github.com/eggplant-umrk/KOKUDO"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border-2 border-silk text-silk px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300"
              >
                <ContactIcon kind="github" size={28} className="group-hover:rotate-12 transition-transform duration-300" />
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* クレジット */}
        <p className="font-mono text-[11px] max-lg:text-[12px] tracking-[0.1em] text-silk-label text-center">
          地図：国土地理院ベクトルタイル ／ 路線：© OpenStreetMap contributors
          <br />
          構成図：stack-diagram（MIT）で作成 ／ ロゴは各社の商標
        </p>

        {/* ＝＝＝ 下部の戻るリンク ＝＝＝ */}
        <div className="reveal reveal-detail pt-16 pb-8 flex justify-center" data-reveal-margin="-50px">
          <Link href="/" className="inline-flex items-center max-lg:min-h-11 text-sm font-bold text-silk-muted hover:text-silk active:text-silk transition-colors">
            ← Back to Home
          </Link>
        </div>

      </article>

      {/* ＝＝＝ フッター（コンタクト情報） ＝＝＝ */}
      {/* 下余白は右下の固定表示（基板の色の切り替え: 高さ 49px + 余白 24px）に文字が隠れない量にする */}
      <footer className="w-full pt-24 pb-24 bg-board-outer border-t border-line flex flex-col items-center mt-16">
        <ContactLinks />

        <p className="text-silk-label text-sm tracking-wider">© 2026 Riku Umezawa. All rights reserved.</p>
      </footer>
      {/* 基板の色の切り替え（右下に固定表示。Tab 順が本文の後になるよう DOM では末尾） */}
      <BoardSwitch variant="floating" />
    </main>
  );
}
