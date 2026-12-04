import Image from "next/image";
import BoardSwitch from "../components/BoardSwitch";
import { workMetadata, workJsonLd } from "../lib/seo";
import type { CSSProperties } from "react";
import Link from "next/link";
import ContactLinks, { ContactIcon } from "../components/ContactLinks";
import RevealInit from "../components/RevealInit";
import YouTubeEmbed from "../components/YouTubeEmbed";

// リポジトリ（eggplant-umrk/TrailDrop）の README の「主な機能」
const features = [
  "出発地・目的地を指定したルート分析",
  "ルート上の受取地点と到着予定時刻の表示",
  "地域の商品の一覧と在庫の表示",
  "2時間単位の受取時間帯を指定した予約",
  "予約完了時の QR コードの発行",
  "スタッフ画面での QR の読み取りと受取完了の処理",
  "予約の確認・キャンセル",
  "デモモード",
];

const techStack = ["React 18", "Vite", "Tailwind CSS", "FastAPI", "Supabase", "Google Routes API", "qrcode.react", "jsQR", "GitHub Actions", "Render"];

// 検索向け: title「作品名 | 梅澤 陸 (Riku Umezawa)」、description は Overview の最初の 1 文、canonical / og / twitter
const work = {
  name: "TrailDrop",
  description: "TrailDropは、目的地へ向かう旅行者のルートと通過時間から、その途中で受け取れる地域の商品を見つけ、予約・受取までをつなげるサービスです。",
  path: "/traildrop",
};
export const metadata = workMetadata(work);
// 構造化データ（CreativeWork）。実行されないスクリプトなので CSP の script-src には影響しない
const jsonLd = workJsonLd(work);

export default function TraildropDetail() {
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
            HACK STAGE 3 最優秀賞受賞
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-silk">
            TrailDrop
          </h1>
          <p className="text-xl text-silk-soft max-w-2xl leading-relaxed mb-4">
            「わざわざ寄る」のではなく「通り道だから寄れる」——旅のルート上で地域の商品を見つけ、予約・受取までをつなげるサービス。
          </p>
          <p className="font-mono text-[12px] tracking-[0.1em] text-silk-label mb-12">
            HACK STAGE 3 ／ 開発期間 2026年9月 ／ 3人チーム
          </p>
        </div>

        <div className="reveal reveal-detail-in w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center aspect-video relative p-8" data-reveal-margin="0px" style={{ transitionDelay: "0.2s", "--y": "30px" } as CSSProperties}>
          <Image
            src="/traildrop-hero.png"
            alt="TrailDrop メインビジュアル"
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
              TrailDropは、目的地へ向かう旅行者のルートと通過時間から、その途中で受け取れる地域の商品を見つけ、予約・受取までをつなげるサービスです。岐阜県七宗町を舞台に、地域の特産品や体験プランといった地域資源を、旅の途中で予約できるアプリとして開発しました。
            </p>
            <p>
              旅行者は出発地・目的地・出発時間を入力すると、ルート上で受け取れる地域商品を確認できます。予約後に発行されるQRコードを使って、道の駅などの無人受取ロッカーで商品を受け取れます。「わざわざ寄る」のではなく「通り道だから寄れる」ことで、いつもの旅に地域との接点をつくることを目指しています。
            </p>
            <p>
              HACK STAGE 3にて最優秀賞を受賞しました。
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
              <h3 className="text-lg font-bold text-silk mb-4">Frontend / UI・UX</h3>
              <p className="text-silk-soft">
                1人（私）。サービスの要件定義から画面設計・フロントエンド実装までを担当
              </p>
            </div>
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">Backend</h3>
              <p className="text-silk-soft">1人。API の設計・実装</p>
            </div>
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">Infra / DB / Review</h3>
              <p className="text-silk-soft">1人。インフラ・データベース構築とコードレビュー</p>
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
            画面は React 18 と Vite、Tailwind CSS で作り、予約後の受取用の QR コードは qrcode.react で発行して、スタッフ画面では jsQR で読み取ります。出発地と目的地を入れると、FastAPI の API が Google Routes API で所要時間と通過予定時刻を計算し、受取地点へは Google Maps で案内します。商品・在庫・予約は Supabase（PostgreSQL）に保存し、API は Render で動かしています。テストとビルドは GitHub Actions で実行します。
          </p>
          {/* スマホ幅では図の文字が小さくなるので、押すと原寸の画像（public/traildrop-architecture.png）を別のタブで開く */}
          <a href="/traildrop-architecture.png" target="_blank" rel="noopener noreferrer" className="block bg-board-outer p-4 md:p-8 rounded-2xl border border-line shadow-sm">
            <Image
              src="/traildrop-architecture.png"
              alt="TrailDrop の構成図。旅行者が画面（React 18 と Vite）で出発地と目的地を入れると、Render で動く FastAPI の API が Google Routes API でルートを計算し、予約を Supabase に保存する。予約が完了すると qrcode.react で QR コードを発行し、Google Maps で受取地点へ案内する。スタッフはスタッフの画面の jsQR でカメラから QR を読み、API に受取の完了を送る。テストとビルドは GitHub Actions"
              width={1764}
              height={2118}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="w-full h-auto object-contain rounded-xl"
            />
          </a>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            図を押すと、大きく表示します。
          </p>
        </section>

        {/* 4. 実際の画面（画面キャプチャをまとめた画像） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Screens
          </h2>
          <div className="prose prose-lg text-silk-soft font-noto leading-relaxed space-y-6">
            <p>
              ルートと通過時刻の確認、商品の予約、QRコードの発行とGoogle Mapsでの案内、受取完了までを、実際に動く形で実装しました。受取地点ごとに到着目安と受取時間帯を表示し、旅程のなかで無理なく立ち寄れるようにしています。
            </p>
          </div>

          <div className="reveal reveal-detail mt-10 w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center relative p-6" data-reveal-margin="-100px" style={{ transitionDelay: "0.1s", transitionDuration: "0.6s" }}>
            <Image
              src="/traildrop-screens.png"
              alt="TrailDrop 実際の画面"
              width={1410}
              height={796}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="w-full h-auto object-contain rounded-xl"
            />
          </div>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            TrailDrop の実際の画面
          </p>
        </section>

        {/* 5. 今後の展望 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Next Steps
          </h2>
          <div className="prose prose-lg text-silk-soft font-noto leading-relaxed space-y-6">
            <p>
              HACK STAGE 3後も開発を継続する予定です。まずは七宗町との連携を深め、事業者と提携して実際の商品・在庫・受取運用を含めたデモ実証を行い、サービスとしての成立可否と収益性を検証します。その上で、七宗町内での規模拡大、さらには他地域への展開を目指しています。
            </p>
            <p>
              技術面では、実際の商品・在庫との連携、QR決済などの実決済への対応、多言語対応を進めていきます。また、今回はAIをプロダクトの機能として十分に活かしきれなかったため、AIによる旅行者への地域提案の高度化にも今後挑戦したいと考えています。
            </p>
          </div>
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
            <YouTubeEmbed id="GyfnruzfmHI" title="TrailDrop Demo" />
          </div>
        </section>

        {/* 基準にない節: 振り返り */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Reflections - HACK STAGE 3を終えて
          </h2>
          <div className="prose prose-lg text-silk-soft font-noto leading-relaxed space-y-6">
            <p>
              最も難しかったのは、単に機能を作ることではなく、「出発地・目的地 → ルート分析 → 通過時間 → 受け取れる商品 → 予約 → QRコード → 受取」という旅行者の一連の行動が矛盾なくつながるようにすることでした。時間・在庫・予約状態が連動するため、実際のユーザー操作を想定して何度も確認し、「この画面では使えるけれど、次の画面ではおかしい」という部分を一つひとつ潰していきました。また、AI開発ツールを積極的に活用し、実装・確認・修正のサイクルを高速に回せたことも工夫の一つです。
            </p>
            <p>
              チーム開発では、「一人で抱え込まないこと」の重要性を学びました。一人で作業するときは集中して切りのいいところまで進めてから共有し、問題にぶつかったときは長時間一人で悩まず、早めに他のメンバーへ相談・共有するようにしました。3人がそれぞれ担当を持ちながら詰まった部分を助け合うことで、チーム全体の開発を止めずに進めることができました。
            </p>
          </div>
        </section>

        {/* 6. リンク（公開しているリポジトリ。動いているサイトのボタンは置かない） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <div className="bg-board-outer border border-line rounded-3xl p-8 md:p-12 shadow-sm flex flex-col items-center text-center">
            <h2 className="text-2xl md:text-3xl font-black mb-8 text-silk tracking-tight">
              Explore the Code
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/eggplant-umrk/TrailDrop"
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
