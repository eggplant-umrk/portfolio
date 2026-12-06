import Image from "next/image";
import BoardSwitch from "../components/BoardSwitch";
import { workMetadata, workJsonLd } from "../lib/seo";
import type { CSSProperties } from "react";
import Link from "next/link";
import ContactLinks, { ContactIcon } from "../components/ContactLinks";
import RevealInit from "../components/RevealInit";

// 公開リポジトリ（gamutegamute/tsunagu）の README の「実装済みの主な機能」から
const features = [
  "避難所・人数・水在庫・緊急度・メモ・報告者名の現場報告",
  "送れなかった報告の端末内への保存と、接続回復後の再送",
  "避難所ごとの本部ダッシュボード（検索・絞り込み・並び替え）",
  "報告履歴・避難所の詳細・水在庫の簡易的な推移と予測",
  "インシデントの確認・対応済みの申請・承認フロー",
  "Google ログインによる本部のロール管理",
  "T-Beam の送受信と Python のゲートウェイを通じた LoRa 連携",
];

const techStack = ["React 19", "Vite (PWA)", "FastAPI", "Python", "PostgreSQL", "GitHub Actions", "LoRa (920MHz)"];

// 検索向け: title「作品名 | 梅澤 陸 (Riku Umezawa)」、description は Overview の最初の 1 文、canonical / og / twitter
const work = {
  name: "TSUNAGU",
  description: "TSUNAGUは、災害時に避難所の状況を収集・可視化するOffline First型の報告プラットフォームです。",
  path: "/tsunagu",
};
export const metadata = workMetadata(work);
// 構造化データ（CreativeWork）。実行されないスクリプトなので CSP の script-src には影響しない
const jsonLd = workJsonLd(work);

export default function TsunaguDetail() {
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
            THE HACK 2026 東海予選1位通過 → 本選 デジタルフォルン賞・副大賞 受賞
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 text-silk">
            TSUNAGU
          </h1>
          <p className="text-xl text-silk-soft max-w-2xl leading-relaxed mb-4">
            「通信が途絶えても、現場の状況は途絶えない」——災害時の避難所状況を収集・可視化するOffline First型の報告プラットフォーム。
          </p>
          <p className="font-mono text-[12px] tracking-[0.1em] text-silk-label mb-12">
            THE HACK 2026 ／ 開発期間 2026年7月〜2026年11月 ／ 3人チーム
          </p>
        </div>

        <div className="reveal reveal-detail-in w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center aspect-video relative p-8" data-reveal-margin="0px" style={{ transitionDelay: "0.2s", "--y": "30px" } as CSSProperties}>
          <Image
            src="/tsunagu-hero.png"
            alt="TSUNAGU メインビジュアル"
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
              TSUNAGUは、災害時に避難所の状況を収集・可視化するOffline First型の報告プラットフォームです。「通信が途絶えても、現場の状況は途絶えない」をコンセプトに、通常時はスマートフォンやPCから詳細な現場報告を送信し、通信が途絶えた場合は端末内に報告を保存して復旧後に自動で再送します。それでも通信が長時間回復しない場合は、職員がT-Beamの非常用Wi-Fiに手動でつなぎ、LoRaという長距離無線を使って、最低限の状況だけを本部へ届けます。
            </p>
            <p>
              THE HACK 2026(東海予選)で1位を通過し、本選では「デジタルフォルン賞」「副大賞」をダブル受賞しました。受賞特典として、2026年11月24日にTOKYO FMホールで開催されたVORN Challenge 2026本戦へのシード出場権も獲得しています。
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
              <h3 className="text-lg font-bold text-silk mb-4">設計・フロントエンド</h3>
              <p className="text-silk-soft">
                1人（私）。アプリ全体の設計と、現場報告フォーム・本部ダッシュボード・インシデント管理画面の UI 設計・実装を担当。LoRa の容量に合わせたパケットの設計や、認証（Cognito）・インフラ構成（ECS Express Mode）の技術選定にも参加
              </p>
            </div>
            <div className="bg-board-outer p-8 rounded-2xl border border-line shadow-sm">
              <h3 className="text-lg font-bold text-silk mb-4">バックエンド・インフラ・LoRa ハードウェア</h3>
              <p className="text-silk-soft">2人</p>
            </div>
          </div>
        </section>

        {/* 3. システム構成（AWS は 2026-11-25 に停止。今は動いていないものは、作ったときの話として書く） */}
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
            現場と本部の画面は React 19 と Vite で作った PWA で、送れなかった報告は端末に保存し、つながったら自動で送り直します。API は FastAPI で、データは PostgreSQL に保存し、React のビルド結果も同じコンテナから配信します。本番は Terraform で作った AWS（ECS Express Mode、RDS、ECR、Cognito、SSM Parameter Store、CloudWatch Logs）の上で動かし、GitHub Actions からデプロイしていました。インターネットが使えないときは、職員が LILYGO T-Beam（ESP32 + SX1276、RadioLib）の非常用 Wi-Fi に手動でつなぎ、専用のフォームから 920MHz 帯の LoRa で最低限の情報を送ります。本部の PC で動く Python のゲートウェイが USB シリアルで受けて API に届けます。保存・再送と LoRa は、自動では切り替わりません。現在は AWS を停止しています。
          </p>
          {/* スマホ幅では図の文字が小さくなるので、押すと原寸の画像（public/tsunagu-architecture.png）を別のタブで開く */}
          <a href="/tsunagu-architecture.png" target="_blank" rel="noopener noreferrer" className="block bg-board-outer p-4 md:p-8 rounded-2xl border border-line shadow-sm">
            <Image
              src="/tsunagu-architecture.png"
              alt="TSUNAGU の構成図。職員は画面（React 19 と Vite の PWA）から報告し、AWS の ECS Express Mode で動く FastAPI の API が RDS（PostgreSQL）に保存する。非常時は職員が T-Beam 送信機の非常用 Wi-Fi に手動でつなぎ、専用のフォームから LoRa 920MHz で本部の T-Beam 受信機に送り、USB シリアルで受けた Python のゲートウェイが API に送る。GitHub Actions が Terraform を実行し、Docker のイメージを ECR に push してデプロイする。AWS には Cognito、SSM、CloudWatch Logs もある。AWS は停止中"
              width={2336}
              height={2098}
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

        {/* 4. 画面（画面キャプチャをまとめた画像。ハッカソンで作ったときの設計の話） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Screens
          </h2>
          <div className="prose prose-lg text-silk-soft font-noto leading-relaxed space-y-6">
            <p>
              通信状態を自動で判定して画面に示し、通信が戻らないときはT-Beamの非常用Wi-Fiを案内するOffline First設計にこだわりました。送り方は自動では切り替えず、LoRaは職員が非常用Wi-Fiに手動でつないで、専用のフォームから送ります。LoRaで送るパケット（Emergency Packet v2）は最大131バイトで、人数・水在庫・緊急度・要請コードに加えて、端末ID・通し番号・時刻・署名を含みます。報告者名やメモなどの詳細・個人情報は載せません。
            </p>
            <p>
              また、緊急度の高い報告から優先的に電波に乗せる設計や、複数の本部PCが同時に運用されてもインシデントの対応状況が正しく同期される仕組みも実装しました。
            </p>
          </div>

          <div className="reveal reveal-detail mt-10 w-full rounded-3xl overflow-hidden shadow-sm border border-line bg-board-outer flex justify-center items-center relative p-6" data-reveal-margin="-100px" style={{ transitionDelay: "0.1s", transitionDuration: "0.6s" }}>
            <Image
              src="/tsunagu-screens.png"
              alt="TSUNAGU 実際の画面（現場報告フォーム・本部ダッシュボード）"
              width={1600}
              height={1000}
              sizes="(min-width: 1024px) 896px, 100vw"
              className="w-full h-auto object-contain rounded-xl"
            />
          </div>
          <p className="text-sm max-md:text-[15px] text-silk-label mt-4 text-center">
            通信状態(オンライン/オフライン)を表示し、通信が戻らないときはT-Beamの非常用Wi-Fiを案内する現場報告フォームと本部ダッシュボード
          </p>
        </section>

        {/* 5. 今後の展望 */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Next Steps
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed">
            まずは大学構内での実証実験を予定しており、避難所やT-Beamの台数を増やすことで、対応規模をそのまま拡張できる設計にしています。実証実験で見えた課題をもとに、将来的には自治体等での試験導入も検討していきたいと考えています。
          </p>
        </section>

        {/* 基準（チャレンジ掲示板）にない節: 振り返り */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <h2 className="text-2xl font-bold border-b-2 border-silk pb-4 mb-8 text-silk">
            Reflections - THE HACK 2026を終えて
          </h2>
          <p className="text-silk-soft font-noto leading-relaxed">
            開発中には、「同じ内容の報告が短時間に重なると、データが消えてしまう」という不具合に実際に遭遇しました。原因を調査し、重複防止の仕組みが正当な報告まで誤って弾いていたことを突き止め、修正しました。アイデアを形にするだけでなく、実際に動かしてみて初めて見つかる問題と向き合い、確実に届く設計まで磨き上げられたことが、今回の一番の学びです。
          </p>
        </section>

        {/* 6. リンク（公開されているリポジトリ） */}
        <section className="reveal reveal-detail" data-reveal-margin="-100px">
          <div className="bg-board-outer border border-line rounded-3xl p-8 md:p-12 shadow-sm flex flex-col items-center text-center">
            <h2 className="text-2xl md:text-3xl font-black mb-8 text-silk tracking-tight">
              Explore the Code
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://github.com/gamutegamute/tsunagu"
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
