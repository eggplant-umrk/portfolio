import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Header from "./components/Header"; // ナビ（スマホのメニュー開閉を持つ）
import HeroCircuit from "./components/HeroCircuit"; // Hero の回路（マイコン U10 とまわりの部品）
import Opening from "./components/Opening"; // 初回訪問のオープニング
import NewsList from "./components/NewsList"; // News の「もっと見る」
import PageEffects from "./components/PageEffects"; // 表示域の監視・パララックス・画面外の停止
import LazyLayerPanel from "./components/LazyLayerPanel"; // レイヤー表示の切り替え（マウスのある端末で、あとから読み込む）
import { pageMetadata, pageUrl, personJsonLd, SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "./lib/seo";
import { worksData, type Work } from "./data/works"; // Selected Works のデータ
import { newsData } from "./data/news"; // Activity & News のデータ
import { contactLinks, ContactIcon } from "./components/ContactLinks"; // 連絡先（URL は lib/profile.ts）

// 検索向け: title / description / canonical / og / twitter（値は app/lib/seo.ts）
export const metadata = pageMetadata({ title: SITE_NAME, description: SITE_DESCRIPTION, path: "/" });

// 構造化データ（JSON-LD）: 人物（app/lib/seo.ts の personJsonLd。sameAs は X と GitHub）とサイト
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    personJsonLd,
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],
};

// このページは Server Component。動く部分（メニュー・News の件数・オープニング・演出の監視）だけを
// 小さな Client Component に分け、本文と装飾はサーバーで HTML にする

// ＝＝＝ 無限マーキー（基板風の表記。CSS keyframes、画面外では停止） ＝＝＝
const marqueeItems = ["UMZW-29", "REV 2026.11", "FRONT-END", "UI/UX", "REACT NATIVE", "FIGMA", "AIT EEE", "NAGOYA"];

const Marquee = () => (
  <div data-pause-offscreen className="marquee relative w-full">
    {/* 上下の銅線の両端に置くパッド（overflow の外に出すため、帯の外側に置く） */}
    <span className="marquee-pad -top-[3px] left-3 md:left-6" aria-hidden="true" />
    <span className="marquee-pad -top-[3px] right-3 md:right-6" aria-hidden="true" />
    <span className="marquee-pad -bottom-[3px] left-3 md:left-6" aria-hidden="true" />
    <span className="marquee-pad -bottom-[3px] right-3 md:right-6" aria-hidden="true" />
    <div className="marquee-lines w-full overflow-hidden py-5 md:py-7">
      <div className="marquee-track flex whitespace-nowrap w-max">
        {/* 2周目は見た目の継ぎ目用なので読み上げ対象から外す */}
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center shrink-0" aria-hidden={half === 1 ? true : undefined}>
            {marqueeItems.map((item, i) => (
              <span key={i} className="font-mono text-[13px] md:text-[14px] tracking-[0.14em] text-silk-label px-4 md:px-6">
                {item} ·
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ＝＝＝ 表示域に入ったら .is-in が付く要素（見た目は globals.css の .reveal）＝＝＝
// 監視は app/lib/reveal.ts（rootMargin ごとに 1 つの IntersectionObserver）。ここは印だけを付けるサーバー側の部品
const Reveal = ({
  children,
  className = "",
  variant = "up",
  delay = 0,
  margin = "-50px",
}: {
  children: ReactNode;
  className?: string;
  variant?: "up" | "fade" | "sm" | "mask";
  delay?: number;
  margin?: string;
}) => (
  <div
    className={`reveal reveal-${variant} ${className}`}
    data-reveal-margin={margin}
    style={delay ? { transitionDelay: `${delay}s` } : undefined}
  >
    {children}
  </div>
);

// ＝＝＝ 部品番号付きセクション見出し（マスクリビール） ＝＝＝
// part: 基板上の部品番号（U1 / U2 / U3 / J1）、index: 連番（01〜04）、tag: 見出し右端の小さな注記
// fid: 見出し行の右端に置く位置合わせマーク（文字列ならそのラベル付き、true ならラベルなし）
const SectionTitle = ({
  part,
  index,
  title,
  tag,
  fid,
}: {
  part: string;
  index: string;
  title: string;
  tag?: string;
  fid?: string | true;
}) => (
  <div className="mb-12 md:mb-16">
    <Reveal variant="fade" className="font-mono text-[13px] tracking-[0.14em] text-accent mb-4">
      {part} / {index}
    </Reveal>
    {/* 見出し行。左端のパッド（円 + 短い線）はスパインの真上に乗るよう absolute で配置する。
        見出しは overflow-hidden の箱の中からせり上がる（.reveal-mask） */}
    <div className="relative flex items-end justify-between gap-4">
      <span className="pcb-pad layer-fcu" aria-hidden="true" />
      <Reveal variant="mask">
        <h2 className="font-display font-bold text-4xl md:text-[56px] leading-none tracking-tight text-silk">
          {title}
        </h2>
      </Reveal>
      <div className="flex items-end shrink-0">
        {/* スマホでは見出しの幅を潰さないよう、ラベル行の右端（見出しの上）に逃がす */}
        {tag && (
          <span className="font-mono text-[12px] tracking-[0.12em] text-silk-label shrink-0 absolute right-0 -top-9 md:static md:pb-1">
            {tag}
          </span>
        )}
        {/* 位置合わせマーク。TEST LOG がある行はその右に 40px 空ける。1023px 以下では非表示 */}
        {fid && (
          <span className={`fiducial hidden lg:flex items-center gap-2 shrink-0 pb-1 ${tag ? "ml-10" : "ml-4"}`} aria-hidden="true">
            {typeof fid === "string" && <span className="layer-silks font-mono text-[11px] tracking-[0.1em] text-silk-label">{fid}</span>}
            <span className="flex items-center justify-center w-[26px] h-[26px] rounded-full border border-line">
              <span className="block w-[10px] h-[10px] rounded-full bg-copper" />
            </span>
          </span>
        )}
      </div>
    </div>
  </div>
);

// ＝＝＝ スパイン（+3V3）から左へ枝分かれした部品（PC のみ表示） ＝＝＝
// 上の端子は水平の短い配線でスパインへ、下の端子は左へ伸びてビア（GND）かネット名（BTN / INT）へつなぐ。
// left / width: 部品の左端と幅（中心がスパイン中心 57.5px の 40px 左 = 17.5px になる値。50% 基準の配線位置に幅が要る）
// pinTop / pinBottom: 端子中心の y（部品の上端基準）
const SpineBranch = ({ cls, refName, value, print, net, left, top, width, pinTop, pinBottom, lands = false }: {
  cls: string; refName: string; value: string; print?: string; net: "GND" | "BTN" | "INT";
  left: number; top: number; width: number; pinTop: number; pinBottom: number; lands?: boolean;
}) => (
  <span className="spine-branch hidden md:block" style={{ left, top, width }} aria-hidden="true">
    <span className="spine-wire spine-wire--in layer-fcu" style={{ top: pinTop }} />
    <span className="spine-wire spine-wire--out layer-fcu" style={{ top: pinBottom }} />
    {net === "GND" && <span className="spine-via layer-fcu" style={{ top: pinBottom }} />}
    <span className={`spine-net layer-silks${net === "GND" ? " spine-net--via" : ""}`} style={{ top: pinBottom }}>{net}</span>
    {/* プローブの当たり判定（上の配線 = +3V3、下の配線とビア = net） */}
    <span className="spine-hit-wire spine-hit-wire--in layer-fcu" style={{ top: pinTop }} data-net="+3V3" />
    <span className="spine-hit-wire spine-hit-wire--out layer-fcu" style={{ top: pinBottom }} data-net={net} />
    <span className={`spine-part ${cls}`} data-net={net} data-label={`${refName} ${value}`}>
      {print && <span className="spine-part-print">{print}</span>}
      {lands && <span className="spine-land spine-land--top layer-fcu" />}
      {lands && <span className="spine-land spine-land--bottom layer-fcu" />}
      <span className="spine-part-label layer-silks"><span className="ref">{refName}</span> <span className="val">{value}</span></span>
    </span>
  </span>
);

// 受賞の行: awardKeep の言葉を inline-block にして、言葉の途中で折り返さないようにする（それ以外の文字はそのまま。文は award のまま）
const renderAward = (award: string, keep?: string[]): ReactNode => {
  if (!keep?.length) return award;
  const parts: ReactNode[] = [];
  let text = "";
  for (let i = 0; i < award.length; ) {
    const word = keep.find((w) => award.startsWith(w, i));
    if (word) {
      if (text) parts.push(text);
      text = "";
      parts.push(<span key={i} className="inline-block">{word}</span>);
      i += word.length;
    } else {
      text += award[i];
      i += 1;
    }
  }
  if (text) parts.push(text);
  return parts;
};

// ＝＝＝ IC チップ型の作品カード（詳細ページがあるものはカード全体がリンク） ＝＝＝
const WorkCard = ({ work, featured = false }: { work: Work; featured?: boolean }) => {
  const inner = (
    <>
      {/* 上: 画像枠 */}
      <div className="relative aspect-video bg-frame border-[1.5px] border-b-0 border-line-dashed rounded-t-[6px] overflow-hidden">
        <Image
          src={work.image.src}
          alt={work.image.alt}
          fill
          sizes={featured ? "(min-width: 1280px) 1110px, (min-width: 768px) calc(100vw - 330px), calc(100vw - 104px)" : "(min-width: 1280px) 525px, (min-width: 1024px) calc(50vw - 200px), (min-width: 768px) calc(100vw - 330px), calc(100vw - 104px)"}
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>
      {/* 下: チップ本体（左右の端子は ::before / ::after） */}
      <div className="chip-body relative flex flex-col flex-1 bg-chip rounded-b-[6px] px-8 pt-7 pb-8">
        <span className="chip-notch" aria-hidden="true" />
        <span className="chip-pin1" aria-hidden="true" />
        <p className="font-mono text-[12px] tracking-[0.12em] text-chip-label">{work.ref}</p>
        <p className="text-[13px] max-md:text-[15px] font-bold text-chip-led mt-3">{renderAward(work.award, work.awardKeep)}</p>
        <h3 className="font-display font-bold text-[34px] leading-tight text-chip-text mt-2">
          {/* titleParts がある作品名（日本語）は、区切りごとに inline-block にして、区切りの位置でだけ折り返す */}
          {work.titleParts
            ? work.titleParts.map((part) => (
                <span key={part} className="inline-block">
                  {part}
                </span>
              ))
            : work.title}
        </h3>
        {/* 767px 以下: 詳細ページがあるカードは説明文を 3 行で切る（続きは詳細ページで読める）。詳細ページがないカードは全文のまま */}
        <p className={`${work.href ? "max-md:line-clamp-3 " : ""}text-[14px] max-md:text-[15px] leading-[1.8] text-chip-soft mt-4`}>{work.description}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {work.tech.map((tech, i) => (
            // 767px 以下: 詳細ページがあるカードは最初の 3 つだけ表示し、残りは下の「+N」で数だけ示す
            <span
              key={tech}
              className={`${work.href && i >= 3 ? "max-md:hidden " : ""}font-mono text-[12px] text-chip-muted border border-chip-line rounded-[3px] px-2 py-1`}
            >
              {tech}
            </span>
          ))}
          {work.href && work.tech.length > 3 && (
            // ただの文字（カード全体がリンクなので、中にボタンは置かない）。読み上げは「ほかN件」
            <span className="md:hidden font-mono text-[12px] text-chip-label px-2 py-1">
              <span aria-hidden="true">+{work.tech.length - 3}</span>
              <span className="sr-only">ほか{work.tech.length - 3}件</span>
            </span>
          )}
        </div>
        <p className="chip-link font-mono text-[13px] text-chip-muted mt-auto pt-6 transition-colors duration-[350ms]">
          {work.href ? "Read Case Study →" : "Preparation..."}
        </p>
      </div>
    </>
  );
  // h-full + flex-col で、同じ段のカードは grid の stretch に合わせて高さがそろう
  const className = "work-card group relative flex flex-col h-full";
  return work.href ? (
    <Link href={work.href} className={className}>
      {inner}
    </Link>
  ) : (
    <div className={className}>{inner}</div>
  );
};

// Works のグリッドで横幅いっぱいにするカード: 件数が奇数のときの1件目だけ。
// 偶数のときは横幅いっぱいのカードを作らず、すべて2枚ずつの段にする（最後の段に1枚だけ残らないように）
const isWideCard = (index: number, total: number) => index === 0 && total % 2 === 1;

export default function Home() {
  return (
    <div className="pcb-board flex flex-col items-center w-full overflow-hidden relative text-silk">
      {/* 構造化データ（実行されないスクリプト。CSP の script-src には影響しない） */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* canonical と og:url（トップだけ末尾 / を付けた形。metadata API だと origin だけになるため、ここで描画して <head> に移してもらう） */}
      <link rel="canonical" href={pageUrl("/")} />
      <meta property="og:url" content={pageUrl("/")} />
      <PageEffects />
      {/* ＝＝＝ Edge.Cuts: 基板の外形線（ページの外周から 12px 内側） ＝＝＝ */}
      <span className="board-edge layer-edge" aria-hidden="true" />

      {/* ＝＝＝ 取り付け穴 H1・H2（767px 以下では非表示） ＝＝＝ */}
      {/* 中心は外形線の角（端から 12px、上辺はヘッダーの下端 + 12px）から縦横 46px 内側 = 端から 58px。
          点線の円（直径 46px）と外形線のすき間は 23px。ラベルは穴の下（横だと 1440px で Hero の 1 行目と重なる） */}
      <span className="mount-hole left-[43px] top-[calc(var(--header-h)+43px)]" aria-hidden="true">
        <span className="mount-hole-label mount-hole-label--below layer-silks">H1</span>
      </span>
      <span className="mount-hole right-[43px] top-[calc(var(--header-h)+43px)]" aria-hidden="true">
        <span className="mount-hole-label mount-hole-label--below layer-silks">H2</span>
      </span>

      {/* ＝＝＝ ナビゲーションヘッダー ＝＝＝ */}
      <Header delayBase={0.2} />

      {/* ＝＝＝ オープニングアニメーション（初回訪問のみ。components/Opening.tsx） ＝＝＝ */}
      <Opening />

      {/* ＝＝＝ 本文（Hero から Get in Touch まで。ヘッダー・オープニング・レイヤー切り替えは外） ＝＝＝ */}
      {/* 親と同じ縦の flex（w-full・items-center）にして、中の並びと幅を変えない */}
      <main className="w-full flex flex-col items-center">

      {/* ＝＝＝ ヒーローセクション ＝＝＝ */}
      {/* PC は左に文字（最大 640px）・右に回路（最大 540px）の2列、スマホは文字→回路の縦並び。
          起動演出は globals.css の .hero-in / .hero-circuit（CSS アニメーション）で、ページ表示と同時に始まる */}
      <section
        data-pause-offscreen
        className="relative min-h-screen-dvh flex flex-col w-full overflow-hidden pt-[calc(var(--header-h)+48px)] pb-8"
      >

        {/* 演出1：背景の光（filter: blur をやめ、静的な radial-gradient で同じ見た目に） */}
        <div className="hidden md:block hero-glow-desktop absolute inset-0 pointer-events-none z-0" />
        <div className="md:hidden hero-glow-mobile absolute inset-0 pointer-events-none z-0" />

        {/* 演出2：背景の巨大透かし文字（scroll に合わせて translateY、表示は CSS animation） */}
        <div
          data-watermark
          className="watermark-in absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0"
        >
          <p className="font-display text-[15vw] md:text-[12vw] font-bold text-silk/5 select-none tracking-tighter">
            PORTFOLIO
          </p>
        </div>

        {/* 2列レイアウト（回路は背景に敷かず、文字と重ねない） */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-24 flex-grow flex flex-col lg:flex-row lg:items-center justify-center gap-12 lg:gap-16">

          {/* 左列: 文字 */}
          <div className="w-full max-w-[640px] lg:flex-1">
            <p className="hero-in font-mono text-[13px] tracking-[0.18em] text-silk-label" style={{ "--d": "0.1s" } as CSSProperties}>
              &gt; POWER ON … OK
            </p>

            <h1
              className="hero-in font-display font-bold text-[56px] md:text-[80px] xl:text-[104px] leading-[0.95] tracking-tight text-silk mt-5"
              style={{ "--d": "0.3s" } as CSSProperties}
            >
              <span className="block">Riku</span>
              <span className="block">Umezawa</span>
            </h1>
            {/* 日本語の名前（検索向け。名前と同じタイミングで現れる） */}
            <p className="hero-in font-sans text-[16px] tracking-[0.1em] text-silk-label mt-3" style={{ "--d": "0.3s" } as CSSProperties}>
              梅澤 陸
            </p>

            <div className="hero-in mt-6" style={{ "--d": "0.5s" } as CSSProperties}>
              <p className="font-mono text-[16px] tracking-[0.2em] uppercase text-copper-light">
                Front-End Developer
              </p>
              <span className="inline-block font-mono text-xs tracking-wider text-copper-light border-[1.5px] border-copper px-3 py-1.5 rounded-full mt-4">
                <span className="whitespace-nowrap">愛知工業大学</span>{" "}
                <span className="whitespace-nowrap">システム工学研究会・</span>
                <span className="whitespace-nowrap">STECH所属・</span>
                <span className="whitespace-nowrap">NxTEND東海事業部</span>
              </span>
              <p className="text-[26px] font-bold text-silk mt-6">フッ軽エンジニア</p>
            </div>

            {/* 実績ごとに li で必ず改行し、実績の中は意味の塊ごとに nowrap で囲んで塊の間でだけ折り返す。
                塊が長すぎるとスマホ幅で右にはみ出すため、1塊は短く保ち、「・」「、」は行頭に来ないよう直前の塊に含める。
                各行の頭の配線と LED は globals.css の .hero-ach li::before / ::after */}
            <ul className="hero-in hero-ach mt-4 space-y-1 text-silk-soft leading-relaxed" style={{ "--d": "0.7s" } as CSSProperties}>
              <li>
                <span className="whitespace-nowrap">SysHack 2026</span>{" "}
                <span className="whitespace-nowrap">CyberAgent賞</span>
                <span className="whitespace-nowrap">『muscloop』、</span>
              </li>
              <li>
                <span className="whitespace-nowrap">THE HACK 2026</span>{" "}
                <span className="whitespace-nowrap">東海予選1位・</span>
                <span className="whitespace-nowrap">本選デジタルフォルン賞・</span>
                <span className="whitespace-nowrap">副大賞</span>
                <span className="whitespace-nowrap">『TSUNAGU』、</span>
              </li>
              <li>
                <span className="whitespace-nowrap">100Program</span>{" "}
                <span className="whitespace-nowrap">優秀インタビュー賞・</span>
                <span className="whitespace-nowrap">オーディエンス賞</span>
                <span className="whitespace-nowrap">『KOKUDO』、</span>
              </li>
              <li>
                <span className="whitespace-nowrap">100Program</span>{" "}
                <span className="whitespace-nowrap">オーディエンス賞×2</span>
                <span className="whitespace-nowrap">『Taleglot』、</span>
              </li>
              <li>
                <span className="whitespace-nowrap">HACK STAGE 3</span>{" "}
                <span className="whitespace-nowrap">最優秀賞</span>{" "}
                <span className="whitespace-nowrap">受賞</span>
                <span className="whitespace-nowrap">『TrailDrop』</span>
              </li>
            </ul>
          </div>

          {/* 右列: 回路の絵 */}
          <div className="hero-circuit w-full max-w-[320px] lg:max-w-[540px] lg:flex-1 mx-auto lg:mx-0 shrink-0">
            <HeroCircuit />
          </div>
        </div>

        {/* 演出3：スクロールインジケーター + 左右のエディトリアルラベル（配色のみ基板パレット） */}
        <div
          className="fade-in relative z-10 w-full px-8 md:px-24 mt-12 shrink-0 flex items-end justify-between pointer-events-none"
          style={{ "--d": "1.2s" } as CSSProperties}
        >
          <span className="hidden md:block font-mono text-[10px] max-lg:text-[12px] tracking-[0.3em] text-silk-label">
            BASED IN AICHI, JAPAN
          </span>

          <div className="flex flex-col items-center mx-auto md:mx-0">
            <span
              className="font-mono text-[10px] max-lg:text-[12px] tracking-[0.3em] text-silk-label mb-4"
              style={{ writingMode: "vertical-rl" }}
            >
              SCROLL
            </span>
            <div className="w-[1px] h-12 md:h-16 bg-line/40 overflow-hidden relative">
              <div className="scroll-hint-bar w-full h-1/2 bg-accent absolute top-0" />
            </div>
          </div>

          <span className="hidden md:block font-mono text-[10px] max-lg:text-[12px] tracking-[0.3em] text-silk-label">
            2029 NEW GRAD — ENGINEER
          </span>
        </div>
      </section>

      {/* ＝＝＝ マーキー帯 ＝＝＝ */}
      <Marquee />

      {/* ＝＝＝ 基板スパイン：About〜Contact の左を縦に流れる配線（Hero には通さない） ＝＝＝ */}
      {/* 各セクションと同じ max-w / padding の透明な箱を重ね、その中で配線を絶対配置することで
          「本文コンテナの左端から 22px（PC 56px）内側」に 1 本の線を通す */}
      <div data-pause-offscreen className="relative isolate w-full">
        <div className="pointer-events-none absolute inset-0 z-0 px-8 md:px-24" aria-hidden="true">
          <div className="relative h-full max-w-7xl mx-auto">
            <span className="pcb-spine layer-fcu left-[21.5px] md:left-[55.5px]" />
          </div>
        </div>

        {/* ＝＝＝ 背景の配線パターン（本文コンテナの外側の余白。1360px 以上のみ、本文より下に描く） ＝＝＝ */}
        <svg className="trace-bg trace-bg-left layer-fcu" aria-hidden="true">
          <defs>
            <pattern id="trace-pattern-left" width="160" height="360" patternUnits="userSpaceOnUse">
              <g className="trace-bg-lines">
                <path d="M20 0 V60 L50 90 V200 L20 230 V360" />
                <path d="M70 0 V40 L100 70 V150 H140" />
                <path d="M120 200 V260 L90 290 V360" />
              </g>
              <g className="trace-bg-vias">
                <circle cx="140" cy="150" r="6" />
                <circle cx="120" cy="200" r="6" />
                <circle cx="50" cy="145" r="4" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#trace-pattern-left)" />
        </svg>
        <svg className="trace-bg trace-bg-right layer-fcu" aria-hidden="true">
          <defs>
            <pattern id="trace-pattern-right" width="160" height="420" patternUnits="userSpaceOnUse">
              <g className="trace-bg-lines">
                <path d="M140 0 V80 L110 110 V240 L140 270 V420" />
                <path d="M90 0 V30 L60 60 V180 H20" />
                <path d="M40 260 H80 L100 280 V420" />
              </g>
              <g className="trace-bg-vias">
                <circle cx="20" cy="180" r="6" />
                <circle cx="40" cy="260" r="6" />
                <circle cx="110" cy="175" r="4" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#trace-pattern-right)" />
        </svg>

      {/* ＝＝＝ About（自己紹介）セクション ＝＝＝ */}
      <section id="about" className="w-full px-8 md:px-24 py-32 scroll-mt-[var(--header-h)]">
        <div className="relative max-w-7xl mx-auto pl-[52px] md:pl-[112px]">
          {/* テストポイント TP1: スパインの始まり（見出しより上）。中心をスパイン（22px / 56px）に合わせる */}
          <span className="spine-tp layer-fcu left-[14.5px] md:left-[48.5px] -top-[73px]" aria-hidden="true">
            <span className="spine-tp-label layer-silks">TP1 · +3V3</span>
          </span>
          <SectionTitle part="U1" index="01" title="About Me" fid="FID1" />
          <div className="flex flex-col lg:flex-row gap-16">

          {/* 左: 本文 */}
          <Reveal margin="-100px" className="w-full lg:flex-1">
            <div className="space-y-6 text-[16px] leading-[2] text-silk-soft font-noto">
              <p>
                愛知工業大学で電気電子工学を専攻している29卒です。大学ではC言語や物理法則などハードウェア寄りの領域を学んでいますが、高校は情報デザイン学科を卒業しておりユーザーの目に直接触れ、体験を根本から変えることができるWebフロントエンドやUI/UXデザインの世界に強く惹かれました。
              </p>
              <p>
                現在はReact Nativeを中心に、Figmaを用いたデザインの基礎設計から実装まで一貫して手を動かす開発を探求しています。あわせてTSUNAGU開発では要件定義から携わり、個人ではRaspberry Piを使ってサーバー領域の学習にも手を出しています。
              </p>
              <p>
                チーム「cpy」としてSysHack 2026や技育博に出場し、プロダクトを形にする楽しさを知りました。THE HACK 2026本選ではTSUNAGUでデジタルフォルン賞・副大賞をW受賞し、VORN Challenge 2026本戦への出場権も獲得しています。2026年8月にはSTECHにも加入し、今後は東海・関東・関西など各地の技術イベントにも積極的に足を運び、エンジニアとしての視野と技術力をさらに広げていきたいと考えています。
              </p>
            </div>
          </Reveal>

          {/* 右: 部品表（BOM）としてのスキル一覧 */}
          <Reveal margin="-100px" delay={0.2} className="w-full lg:w-[320px] lg:shrink-0">
            <p className="font-mono text-[12px] tracking-[0.14em] text-silk-label mb-4">BOM — SKILLS &amp; TECHNOLOGIES</p>
            <div className="silk-frame">
              <span className="silk-frame-label" aria-hidden="true">U1A · BOM</span>
            <table className="bom w-full font-mono text-[14px]">
              <thead>
                <tr>
                  <th scope="col">REF</th>
                  <th scope="col">PART</th>
                </tr>
              </thead>
              <tbody>
                {["Figma", "React Native (Expo)", "React", "Firebase", "AWS", "Raspberry Pi", "GitHub", "C", "Python"].map((skill, i) => (
                  <tr key={skill}>
                    <td>IC{i + 1}</td>
                    <td>{skill}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </Reveal>

          </div>
        </div>
      </section>

      {/* ＝＝＝ ニュース＆アクティビティ セクション ＝＝＝ */}
      <section id="news" className="w-full px-8 md:px-24 py-24 scroll-mt-[var(--header-h)]">
        <div className="relative max-w-7xl mx-auto pl-[52px] md:pl-[112px]">
          {/* About と News の間の抵抗 R1（+3V3 → R1 → BTN: ボタン入力のプルアップ） */}
          <SpineBranch cls="spine-part--r1" refName="R1" value="10k" print="103" net="BTN" left={8.5} width={18} top={-33} pinTop={3} pinBottom={31} />
          <SectionTitle part="U2" index="02" title="Activity & News" tag="TEST LOG" fid />

          {/* 一覧と「もっと見る」（表示件数の状態だけクライアント側。components/NewsList.tsx） */}
          <NewsList items={newsData} />
        </div>
      </section>

      {/* ＝＝＝ プロジェクトセクション ＝＝＝ */}
      <section id="projects" className="w-full px-8 md:px-24 py-32 scroll-mt-[var(--header-h)]">
        <div className="relative max-w-7xl mx-auto pl-[52px] md:pl-[112px]">
          {/* News と Works の間のコンデンサ C1（+3V3 → C1 → GND） */}
          <SpineBranch cls="spine-part--c" refName="C1" value="100n" net="GND" left={10.5} width={14} top={-47} pinTop={3.5} pinBottom={26.5} />
          <SectionTitle part="U3" index="03" title="Selected Works" fid="FID2" />

          {/* 2列（スマホは1列）。件数が奇数のときだけ1件目を横幅いっぱいにして、残りを2枚ずつの段にそろえる
              （件数が変わっても isWideCard で決まる）。端子が左右に 10px はみ出すぶん横の余白を確保 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-[56px] gap-x-[64px] px-[10px]">
            {worksData.map((work, i) => {
              const wide = isWideCard(i, worksData.length);
              return (
                <Reveal key={work.title} margin="-100px" className={wide ? "lg:col-span-2" : ""}>
                  <WorkCard work={work} featured={wide} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ＝＝＝ フッター（コンタクトセクション） ＝＝＝ */}
      <footer id="contact" className="relative w-full px-8 md:px-24 pt-32 pb-12 border-t border-line scroll-mt-[var(--header-h)]">
        {/* ＝＝＝ 取り付け穴 H3・H4（中心は左右の端から 58px、ページの下端から 100px）。
            下端から 58px だと左下に固定の LAYERS ボタン（下 24px・高さ 44px）に点線の円がかかるので、円の下端が
            ボタンの上端から 9px 離れる高さにする。ラベルは穴の上（横だと 1440px で H4 が「BACK TO TOP ↑」と重なる） ＝＝＝ */}
        <span className="mount-hole left-[43px] bottom-[85px]" aria-hidden="true">
          <span className="mount-hole-label mount-hole-label--above layer-silks">H3</span>
        </span>
        <span className="mount-hole right-[43px] bottom-[85px]" aria-hidden="true">
          <span className="mount-hole-label mount-hole-label--above layer-silks">H4</span>
        </span>
        <div className="relative max-w-7xl mx-auto pl-[52px] md:pl-[112px]">
          {/* Works と Contact の間の抵抗 R2（+3V3 → R2 → INT: 割り込み信号のプルアップ。リード線の先はスルーホールのランド） */}
          <SpineBranch cls="spine-part--r2" refName="R2" value="4k7" net="INT" left={9.5} width={16} top={-50} pinTop={-10} pinBottom={46} lands />
          <SectionTitle part="J1" index="04" title="Get in Touch" />

          <Reveal margin="0px" delay={0.1} className="max-w-md mb-12">
            <p className="text-silk-muted leading-relaxed">
              お仕事のご相談、イベントのお誘い、おすすめのラーメン情報など、お気軽にご連絡ください。
            </p>
          </Reveal>

          {/* コネクタ: 点線枠の中に各連絡先を「ピン」として並べる。右側（足りなければ下）に BOARD INFO */}
          <div className="flex flex-wrap items-start gap-6 mb-24">
          <Reveal margin="0px" delay={0.2} className="max-w-3xl border-[1.5px] border-dashed border-line-strong rounded-[6px] px-8 py-7">
            <p className="font-mono text-[12px] tracking-[0.12em] text-silk-label mb-6">J1 — CONNECTOR</p>
            <div className="flex flex-wrap gap-7">
              {contactLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="pin flex flex-col items-start gap-3"
                >
                  {/* ピン番号 */}
                  <span className="layer-silks font-mono text-[10px] max-lg:text-[12px] leading-none text-silk-label" aria-hidden="true">{i + 1}</span>
                  {/* 1 番ピン（X）だけ四角いパッド、2・3 番は丸いパッド */}
                  <span className={`pin-pad layer-fcu${i > 0 ? " pin-pad--round" : ""}`} aria-hidden="true" />
                  <span className="pin-label flex items-center gap-2 font-mono text-[13px] text-silk transition-colors duration-200">
                    <ContactIcon kind={link.icon} />
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal margin="0px" delay={0.3}>
            <div className="silk-frame" aria-hidden="true">
              <span className="silk-frame-label">BOARD INFO</span>
              <p className="font-mono text-[11px] max-lg:text-[12px] leading-[1.7] tracking-[0.12em] text-silk-label whitespace-pre">{"RU-PORTFOLIO\nREV 2026.11 · 2 LAYER\nDESIGNED IN NAGOYA"}</p>
            </div>
          </Reveal>
          </div>

          {/* フッター（従来の「BACK TO TOP ↑」リンクは残す） */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-8 border-t border-line font-mono text-[12px] tracking-[0.12em] text-silk-label">
            <p>© RIKU UMEZAWA</p>
            <p>BOARD: PORTFOLIO · REV 2026.11 · MADE IN NAGOYA</p>
            <a href="#" className="hover:text-copper-hover active:text-copper-hover transition-colors max-lg:inline-flex max-lg:items-center max-lg:min-h-11">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>

        {/* ＝＝＝ プローブの当たり判定: スパイン（+3V3）の上に重ねる 14px 幅の透明な帯。本文には重ならない ＝＝＝ */}
        <div className="pointer-events-none absolute inset-0 z-10 px-8 md:px-24" aria-hidden="true">
          <div className="relative h-full max-w-7xl mx-auto">
            <span className="spine-hit layer-fcu left-[16.5px] md:left-[50.5px]" data-net="+3V3" />
          </div>
        </div>
      </div>
      {/* ＝＝＝ /基板スパイン ＝＝＝ */}
      </main>
      {/* ＝＝＝ レイヤー表示の切り替え（左下に固定、1024px 以上のみ。マウスのある端末で、手が空いてから読み込む） ＝＝＝ */}
      <LazyLayerPanel />
    </div>
  );
}
