import Image from "next/image";
import BoardSwitch from "../components/BoardSwitch";
import { workMetadata, workJsonLd } from "../lib/seo";
import type { CSSProperties } from "react";
import Link from "next/link";
import ContactLinks, { ContactIcon } from "../components/ContactLinks";
import RevealInit from "../components/RevealInit";

// リポジトリ（gamutegamute/muscle-hackathon）の README の「主な機能」
const features = [
  "AI トレーナーへの相談（相談した内容をそのまま記録へつなげる）",
  "手動入力・タイマー・ストップウォッチでのトレーニング記録",
  "累計時間・連続日数・カレンダー・実績とバッジでの継続の可視化",
  "フレンド申請と期間別のランキング",
  "プロフィール画像の端末間での共有",
  "登録ユーザーとゲストの両方での利用",
  "テーマカラーの変更とプッシュ通知",
];

const techStack = ["React Native (Expo)", "TypeScript", "Expo Router"];

// 検索向け: title「作品名 | 梅澤 陸 (Riku Umezawa)」、description は Overview の最初の 1 文、canonical / og / twitter
const work = {
  name: "muscloop",
  description: "10〜20代の若年層をターゲットにした、モチベーションを維持するための新感覚フィットネスサポートアプリ。",
  path: "/muscloop",
};
export const metadata = workMetadata(work);
// 構造化データ（CreativeWork）。実行されないスクリプトなので CSP の script-src には影響しない
const jsonLd = workJsonLd(work);

export default function MuscloopDetail() {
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
            SysHack 2026 CyberAgent賞 / 技育博 出展
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-silk">
            muscloop
          </h1>
          <p className="text-xl text-silk-soft max-w-2xl leading-relaxed mb-4">
            10〜20代の若年層をターゲットにした、モチベーションを維持するための新感覚フィットネスサポートアプリ。
          </p>
          <p className="font-mono text-[12px] tracking-[0.1em] text-silk-label mb-12">
            SysHack 2026 ／ 開発期間 2026年3月〜2026年5月 ／ 5人チーム（5月の継続開発は3人）
          </p>
        </div>

        <div className="reveal reveal-detail-in w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center aspect-video relative p-8" data-reveal-margin="0px" style={{ transitionDelay: "0.2s", "--y": "30px" } as CSSProperties}>
          <Image
            src="/muscloop.webp"
            alt="muscloop Pamphlet"
            fill
            priority
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-contain p-4"
          />
        </div>
      </header>

      {/* ＝＝＝ プロジェクト詳細 ＝＝＝ */}
      <article className="w-full px-8 md:px-24 max-w-4xl mx-auto space-y-24 flex-grow">

        {/* 1. プロジェクト概要（リポジトリの README と、このページにある事実だけで書く） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Overview
          </h2>
          <div className="prose prose-lg text-silk-soft font-noto leading-relaxed space-y-6">
            <p>
              10〜20代の若年層をターゲットにした、モチベーションを維持するための新感覚フィットネスサポートアプリです。筋トレを始めても続かない人のために、AI 相談、トレーニング記録、実績、通知、フレンド、ランキングをひとつにつなぎ、何をすればよいか迷う時間と記録の手間を減らします。SysHack 2026 で CyberAgent 賞を受賞し、技育博2026 vol.1 に出展しました。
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
            Team cpy & Roles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">フロントエンド（モバイルアプリ）</h3>
              <p className="text-silk-soft">
                1人（私）。Expo / React Native のアプリの UI/UX デザインから実装までを担当。Figma で画面を設計し、GitHub のブランチ管理とコードレビュー、バックエンド（FastAPI）のメンバーとの API の連携も担当
              </p>
            </div>
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">バックエンド・インフラなど</h3>
              <p className="text-silk-soft">4人</p>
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
            アプリは Expo（React Native）と TypeScript で作り、Expo Router で画面を切り替えて、iOS・Android と Web で同じコードを動かします。ログインは Firebase Authentication で、記録やフレンドのデータは Firestore に、プロフィール画像は Firebase Storage に保存します。API は FastAPI を Docker のコンテナにして AWS の ECS / Fargate で動かし、Application Load Balancer で受けて、AI 相談では Gemini API を呼びます。Web 版は Vercel で配信し、/api/ へのアクセスを API に転送しています。現在は AWS を停止しています。
          </p>
          {/* スマホ幅では図の文字が小さくなるので、押すと原寸の画像（public/muscloop-architecture.png）を別のタブで開く */}
          <a href="/muscloop-architecture.png" target="_blank" rel="noopener noreferrer" className="block bg-board-outer p-4 md:p-8 rounded-2xl border border-line shadow-sm">
            <Image
              src="/muscloop-architecture.png"
              alt="muscloop の構成図。iOS・Android のアプリと、Vercel で配信する Web 版は、Expo（React Native）の同じコード。アプリは API を呼び、Web 版は /api/* を転送して、AWS の ALB から ECS / Fargate で動く FastAPI（Docker）に届く。API は Firebase の Firestore に記録とフレンドを保存し、AI 相談で Gemini API を呼び、Expo Push で通知を送る。ログインは Firebase Authentication、プロフィール画像は Storage。AWS は停止中"
              width={2016}
              height={2054}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="w-full h-auto object-contain rounded-xl"
            />
          </a>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            点線の枠は、いま停止しているものです。
            <br />
            図を押すと、大きく表示します。
          </p>
        </section>

        {/* 4. 今後の展望 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Next Steps
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed">
            技育博で企業の皆様からいただいたフィードバックをもとに、現在のプロトタイプの改善を進めています。今後はApple Developer Programへの登録を経てHealthKitとの連携を実現し、歩数や活動量などのヘルスケアデータを取得・可視化できる機能を実装予定です。これにより、ユーザーの日々の行動データをアプリ体験へ自然に組み込み、健康習慣の定着を促進するプラットフォームへと発展させていきます。
          </p>
        </section>

        {/* 基準（チャレンジ掲示板）にない節: 振り返り */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Reflections - SysHack & 技育博を終えて
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed">
            初めてのプロダクト開発だったこともあり、企画や設計の段階での判断が後の開発に大きく影響することを実感しました。構想段階での課題や改善点も多く見つかり、プロダクト開発の難しさと奥深さを学ぶ貴重な経験となりました。また、会場ではレベルの高い参加者の方々や魅力的なプロダクトに数多く触れることができ、大きな刺激とモチベーションを得ることができました。現在はAIを活用しながら開発を進めていますが、技術的な理解をより深められるよう継続的に学習を重ね、自身の力で実装できる領域を広げていきたいと考えています。今後はインターンシップなどにも積極的に参加し、実践的な経験を積みながらエンジニアとして成長していきたいです。
          </p>
        </section>

        {/* 5. リンク */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <div className="bg-board-outer border border-line rounded-3xl p-8 md:p-12 shadow-sm flex flex-col items-center text-center">
            <h2 className="text-2xl md:text-3xl font-black mb-8 text-silk tracking-tight">
              Explore the Code
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/gamutegamute/muscle-hackathon"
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
