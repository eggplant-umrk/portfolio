import Image from "next/image";
import BoardSwitch from "../components/BoardSwitch";
import { workMetadata, workJsonLd } from "../lib/seo";
import type { CSSProperties } from "react";
import Link from "next/link";
import ContactLinks, { ContactIcon } from "../components/ContactLinks";
import RevealInit from "../components/RevealInit";
import YouTubeEmbed from "../components/YouTubeEmbed";

// 公開版の「デモで入る」で撮った PC 幅の画面（public/branchat-screen-*.webp、1600×900）。名前は見本のデータ
const screens = [
  {
    src: "/branchat-screen-discussion.webp",
    alt: "話し合いの画面。「保守の料金をどうするか」の話し合いに、見本の4つの発言が並ぶ",
    caption: "話し合い",
  },
  {
    src: "/branchat-screen-draft.webp",
    alt: "AI の下書きの画面。議事録の話し合いから作った「やること」2件と「保留」1件が、反映のお願いの項目として並ぶ",
    caption: "AI の下書き",
  },
  {
    src: "/branchat-screen-decisions.webp",
    alt: "プロジェクトの画面。左に決まったことの一覧（決定・やること）、右に話し合い中・反映のお願い中・反映ずみの話し合いが並ぶ",
    caption: "決まったことの一覧",
  },
  {
    src: "/branchat-screen-engineer.webp",
    alt: "エンジニアモードのプロジェクトの画面。同じ内容を main・ブランチ・PR 中・マージ済み・コミットログといった git の言葉で表示する",
    caption: "エンジニアモード",
  },
];

const features = [
  "営業 ⇄ PM の視点の切り替え（出す人と、確かめて反映する人の2人を1人で体験できるデモ）",
  "7歩の案内、登録なしの「デモで入る」、場面ごとの見本（営業・PTA・開発者）",
  "変わった記録とリバート（取り消し）、反映のお願いの一覧・コメント・ぶつかりの警告",
  "未読の印、Slack への通知（Webhook、一方通行）",
  "AI が使えないときも案内が止まらない作り（見本の下書きに切り替える）。AI の回数・金額の上限つき",
];

const techStack = ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Gemini API", "Playwright", "GitHub Actions", "ロリポップ！デプロイナウ"];

const nextSteps = [
  "Slack から移ってもらう口（管理者の書き出しファイルの取り込み、Slack で選んだメッセージを branchat に送るボタン）",
  "通知（呼ばれたとき・自分の番のとき）",
  "話し合い中のすべてに、最後の発言の1行を出す",
];

// 検索向け: title「作品名 | 梅澤 陸 (Riku Umezawa)」、description は Overview の最初の 1 文、canonical / og / twitter
const work = {
  name: "branchat",
  description: "branchat は、Slack の代わりに使える、決まったことが流れないチャットです。",
  path: "/branchat",
};
export const metadata = workMetadata(work);
// 構造化データ（CreativeWork）。実行されないスクリプトなので CSP の script-src には影響しない
const jsonLd = workJsonLd(work);

export default function BranchatDetail() {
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
            Google AI Challenge・デプロイナウコンテスト 応募中
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-silk">
            branchat
          </h1>
          <p className="text-xl text-silk-soft max-w-2xl leading-relaxed mb-4">
            決まったことが、流れないチャット。
          </p>
          <p className="font-mono text-[12px] tracking-[0.1em] text-silk-label mb-12">
            個人開発 ／ 開発期間 2026年11月〜2026年12月 ／ 1人
          </p>
        </div>

        <div className="reveal reveal-detail-in w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center aspect-video relative p-8" data-reveal-margin="0px" style={{ transitionDelay: "0.2s", "--y": "30px" } as CSSProperties}>
          <Image
            src="/branchat-hero.webp"
            alt="branchat メインビジュアル"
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
              branchat は、Slack の代わりに使える、決まったことが流れないチャットです。話題ごとに話し合いを分け、AI（Gemini）が話し合いから「決定・やること・保留」の下書きを作ります。人が確かめて「反映する」を押すと、チームの「決まったことの一覧」に残り、いつ・誰が・どの話し合いで決めたかの記録も残ります。
            </p>
            <p>
              git の考え方（ブランチ・PR・レビュー・マージ・履歴）を、git の言葉を使わずに、エンジニアでない人でも使える形にしました。エンジニア向けに、git の言葉で表示するエンジニアモードもあります。名前は branch と chat を合わせた造語です。
            </p>
            <p>
              実務で Slack を使っていて、話がすぐ流れて「どこで決まったのか」をたどれず、「今何が確定しているのか」も分かりにくかったことが、作ったきっかけです。
            </p>
            <p>
              2026年11月29日に、Google AI Challenge（はたらく・まなぶ部門）と、デプロイナウコンテスト by GMO ペパボ（11月の月間賞と、12月8日締切の本選）に応募しました。結果は2027年1月中旬の予定です。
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
              1人（私）。企画・ヒアリング・要件定義・設計の判断と、使う人の役を決めた試し使いでの検証を担当。実装は AI のコーディングツールで行いました。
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
            画面と API は Next.js 16（App Router）・TypeScript・Tailwind CSS v4 で作り、ロリポップ！デプロイナウで公開しています。GitHub と連携していて、main に push すると自動で公開されます。データは Supabase（PostgreSQL・行ごとの権限 RLS・Realtime・匿名ログイン）に置いています。「決定・やること・保留」の下書きは Gemini API で作り、Gemini が答えないときは予備の Claude Haiku を使います。Supabase の無料プランで DB が止まらないように、GitHub Actions で毎日 DB を起こしています。テストは、単体が約580件、DB（PGlite）が約820件、画面の通し（Playwright）が約115件、公開版の確かめが19件です。
          </p>
          {/* スマホ幅では図の文字が小さくなるので、押すと原寸の画像（public/branchat-architecture.png）を別のタブで開く */}
          <a href="/branchat-architecture.png" target="_blank" rel="noopener noreferrer" className="block bg-board-outer p-4 md:p-8 rounded-2xl border border-line shadow-sm">
            <Image
              src="/branchat-architecture.png"
              alt="branchat の構成図。利用者はブラウザで branchat（Next.js 16）を使い、branchat は Supabase の PostgreSQL（行ごとの権限 RLS）を読み書きする。Supabase には Realtime と匿名ログインもある。「決定・やること・保留」の下書きは Gemini API で作り、答えないときは予備の Claude Haiku を使う。GitHub の main に push するとロリポップ！デプロイナウが自動で公開し、GitHub Actions が毎日 DB を起こす。通知は Slack の Webhook に送る"
              width={2056}
              height={2054}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="w-full h-auto object-contain rounded-xl"
            />
          </a>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            図を押すと、大きく表示します。
          </p>
        </section>

        {/* 4. 画面（PC 幅） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Screens
          </h2>
          {/* 640px 以上は 2 列、未満は 1 列 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {screens.map((s) => (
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
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            どの画面も、公開版の「デモで入る」の見本のデータで撮っています。
          </p>
        </section>

        {/* 5. 今後の展望 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Next Steps
          </h2>
          <ul className="list-disc list-inside text-silk-soft font-noto leading-relaxed space-y-2">
            {nextSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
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
            <YouTubeEmbed id="q9DoiC5J-h0" title="branchat Demo" />
          </div>
        </section>

        {/* 6. リンク（公開版・公開用のリポジトリ・デモ動画） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <div className="bg-board-outer border border-line rounded-3xl p-8 md:p-12 shadow-sm flex flex-col items-center text-center">
            <h2 className="text-2xl md:text-3xl font-black mb-8 text-silk tracking-tight">
              Explore the Code
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://branchat.lolipop-now.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-silk text-board px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-md"
              >
                公開版を開く
              </a>
              <a
                href="https://github.com/eggplant-umrk/branchat"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 border-2 border-silk text-silk px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300"
              >
                <ContactIcon kind="github" size={28} className="group-hover:rotate-12 transition-transform duration-300" />
                GitHub
              </a>
              <a
                href="https://youtu.be/q9DoiC5J-h0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-2 border-silk text-silk px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300"
              >
                デモ動画を見る
              </a>
            </div>
            <p className="text-sm max-md:text-[15px] text-silk-label mt-6">
              {/* 375px で「す。」だけが次の行に出ないよう、かたまりごとに inline-block にして区切りでだけ折り返す */}
              <span className="inline-block">「デモで入る」で</span>
              <span className="inline-block">登録なしで試せます。</span>
            </p>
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
