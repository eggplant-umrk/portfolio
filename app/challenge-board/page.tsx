import Image from "next/image";
import BoardSwitch from "../components/BoardSwitch";
import { workMetadata, workJsonLd } from "../lib/seo";
import type { CSSProperties } from "react";
import Link from "next/link";
import ContactLinks, { ContactIcon } from "../components/ContactLinks";
import RevealInit from "../components/RevealInit";

// スマホ幅の画面（public/challenge-board-sp-*.png、780×1688）
const mobileScreens = [
  { src: "/challenge-board-sp-friends-light.png", alt: "友だち用サイトのスマホの画面。今週の締切の件数と、近い順の一覧", caption: "友だち用サイト" },
  { src: "/challenge-board-sp-board-light.png", alt: "自分用の掲示板のスマホの画面。日ごとの締切と、締切の種類の記号", caption: "自分用の掲示板" },
];

// PC 幅の画面（public/challenge-board-pc-*.png、1280×800）
const pcScreens = [
  { src: "/challenge-board-pc-friends-light.png", alt: "友だち用サイトの PC の画面。締切の一覧と、応募予定をまとめる欄", caption: "友だち用サイト" },
  { src: "/challenge-board-pc-board-light.png", alt: "自分用の掲示板の PC の画面。1週間の締切と、種類・状態での絞り込み", caption: "自分用の掲示板" },
];

const features = [
  "今日から7日（14日にも切り替え）の締切を、日ごとの件数で表示",
  "作品提出・エントリー・参加申込・書類提出を、記号と文字で区別",
  "☆と状態（気になる・応募予定・応募済み・見送りなど）で進み具合を記録",
  "見つけた募集の URL を受け箱に入れると、次の朝の収集で掲示板に追加",
  "カレンダーとガントで締切の重なりを確認し、応募予定を .ics に書き出し",
  "毎朝の収集が動いていない日は、画面の上に知らせを表示",
  "友だち用サイトはアカウントなしで開け、出発地と卒業年に合うものをおすすめ",
];

const techStack = ["PWA", "Vercel", "Python", "GitHub"];

const nextSteps = [
  "デスクトップ PC で通知に必要な項目だけの JSON を作り、Tailscale で Raspberry Pi に置く",
  "Raspberry Pi 5 が毎朝 8:10 に、7日以内の締切を Discord に1通送る",
  "10:12 に connpass の API で候補を探す",
];

// 検索向け: title「作品名 | 梅澤 陸 (Riku Umezawa)」、description は Overview の最初の 1 文、canonical / og / twitter
const work = {
  name: "チャレンジ掲示板",
  description: "ハッカソンやインターンの締切の見落としを減らすために、毎朝締切を集めて、近い順に1つの画面に並べる掲示板です。",
  path: "/challenge-board",
};
export const metadata = workMetadata(work);
// 構造化データ（CreativeWork）。実行されないスクリプトなので CSP の script-src には影響しない
const jsonLd = workJsonLd(work);

export default function ChallengeBoardDetail() {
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
            個人開発
          </span>
          {/* 日本語の作品名は、区切り（チャレンジ / 掲示板）の位置でだけ折り返す */}
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-silk">
            <span className="inline-block">チャレンジ</span>
            <span className="inline-block">掲示板</span>
          </h1>
          <p className="text-xl text-silk-soft max-w-2xl leading-relaxed mb-4">
            毎朝集めた締切を、近い順に1つの画面で。
          </p>
          <p className="font-mono text-[12px] tracking-[0.1em] text-silk-label mb-12">
            開発期間 2026年11月〜2026年12月 ／ 個人開発
          </p>
        </div>

        <div className="reveal reveal-detail-in w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center aspect-video relative p-8" data-reveal-margin="0px" style={{ transitionDelay: "0.2s", "--y": "30px" } as CSSProperties}>
          <Image
            src="/challenge-board-hero.png"
            alt="チャレンジ掲示板 メインビジュアル"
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
              ハッカソンやインターンの締切の見落としを減らすために、毎朝締切を集めて、近い順に1つの画面に並べる掲示板です。東京のカンファレンスに参加したとき、29卒向けのインターンにすでに参加している人がいて、情報の差を感じたことが作ったきっかけです。募集は主催者のサイトや PR TIMES、Peatix などあちこちに出て、締切の形も作品の提出・エントリー・参加の申込・書類の提出とばらばらです。自分用の掲示板のほかに、友だちが URL だけで見られるサイトも公開しています。
            </p>
          </div>
          <h3 className="text-lg font-bold text-silk mt-10 mb-4">主な機能</h3>
          <ul className="list-disc list-inside text-silk-soft font-noto leading-relaxed space-y-2">
            {features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        {/* 2. 担当（個人開発） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Team & Roles
          </h2>
          <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
            <h3 className="text-lg font-bold text-silk mb-4">梅澤 陸</h3>
            <p className="text-silk-soft">
              個人開発です。企画からデザイン・実装・公開までを1人で担当しました。
            </p>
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
            掲示板は1つの HTML ファイルで作り、毎朝、生成 AI の予約タスクが募集のページを読んで、データを更新します。友だち用サイトは、個人の項目を落とした公開用の JSON と HTML だけを GitHub に置き、Vercel で配信しています。状態やメモなどの記録は、自分用の掲示板にだけ残ります。
          </p>
          {/* スマホ幅では図の文字が小さくなるので、押すと原寸の画像（public/challenge-board-architecture.png）を別のタブで開く */}
          <a href="/challenge-board-architecture.png" target="_blank" rel="noopener noreferrer" className="block bg-board-outer p-4 md:p-8 rounded-2xl border border-line shadow-sm">
            <Image
              src="/challenge-board-architecture.png"
              alt="チャレンジ掲示板の構成図。毎朝、生成 AI の予約タスクが主催者のサイトなどを読んで掲示板のデータを更新し、利用者はスマホと PC で掲示板を見る。個人の項目を除いた公開用の JSON を GitHub に push し、Vercel が友だち用サイトとして配信する。Raspberry Pi 5 から Discord への通知は設置前"
              width={2416}
              height={2250}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="w-full h-auto object-contain rounded-xl"
            />
          </a>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            点線の枠は、まだ設置していないものです。
            <br />
            図を押すと、大きく表示します。
          </p>
        </section>

        {/* 4. 画面（スマホ幅と PC 幅） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Screens
          </h2>
          {/* スマホ幅: KOKUDO の App Screens と同じ 2 列（768px 以上は 4 列ぶんの幅で、2 枚を中央の 2 列に置く） */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {mobileScreens.map((s, i) => (
              <figure key={s.src} className={`${i === 0 ? "md:col-start-2 " : ""}m-0`}>
                <div className="rounded-2xl overflow-hidden border border-line bg-board-outer shadow-sm">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={780}
                    height={1688}
                    sizes="(min-width: 768px) 160px, 45vw"
                    className="w-full h-auto"
                  />
                </div>
                <figcaption className="font-mono text-[11px] max-lg:text-[12px] tracking-[0.12em] text-silk-label mt-2 text-center">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          {/* PC 幅: 640px 以上は 2 列、未満は 1 列 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
            {pcScreens.map((s) => (
              <figure key={s.src} className="m-0">
                <div className="rounded-2xl overflow-hidden border border-line bg-board-outer shadow-sm">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={1280}
                    height={800}
                    sizes="(min-width: 640px) 340px, 100vw"
                    className="w-full h-auto"
                  />
                </div>
                <figcaption className="font-mono text-[11px] max-lg:text-[12px] tracking-[0.12em] text-silk-label mt-2 text-center">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            どの画面も、個人の項目を抜いた公開用のデータで撮っています。
          </p>
        </section>

        {/* 5. 今後の展望 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Next Steps
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed mb-4">
            締切を知らせる通知のしくみは、まだ設置していません。設置前のものは次のとおりです。
          </p>
          <ul className="list-disc list-inside text-silk-soft font-noto leading-relaxed space-y-2">
            {nextSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        {/* 6. リンク */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <div className="bg-board-outer border border-line rounded-3xl p-8 md:p-12 shadow-sm flex flex-col items-center text-center">
            <h2 className="text-2xl md:text-3xl font-black mb-8 text-silk tracking-tight">
              Explore the Code
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://challenge-board-friends.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-2 border-silk text-silk px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300"
              >
                サイトを見る
              </a>
              <a
                href="https://github.com/eggplant-umrk/challenge-board-app"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 bg-silk text-board px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-md"
              >
                <ContactIcon kind="github" size={28} className="group-hover:rotate-12 transition-transform duration-300" />
                GitHub
              </a>
            </div>
          </div>
        </section>

        {/* クレジット */}
        <p className="font-mono text-[11px] max-lg:text-[12px] tracking-[0.1em] text-silk-label text-center">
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
