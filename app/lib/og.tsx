import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

// ＝＝＝ SNS 共有用の画像（OGP / Twitter カード）を 1200×630 で生成する共通処理 ＝＝＝
// トップは名前と肩書き、詳細ページは作品名を大きく出す。白い基板（点のグリッド・レジストの下の配線・トップと同じ見た目の IC「UMZW-29」）は
// SVG を data URI にして背景に敷き、文字は ImageResponse（satori）で描く。
// フォント: satori は woff2 を読めないので scripts/fonts-src/ の TTF を使う
//   - Chakra Petch Bold（名前・作品名・IC の型番）/ JetBrains Mono Regular（ラベル）
//     satori は可変フォント JetBrainsMono[wght].ttf を読めないため、wght=400 で固定した JetBrainsMono-Regular.ttf
//     （scripts/instance-font.mjs で生成。ASCII と · — など記号のみ）を使う
//   - Zen Kaku Gothic New Bold（日本語の見出し）
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const FONT_DIR = path.join(process.cwd(), "scripts", "fonts-src");

// 白の基板の配色（globals.css の :root と同じ値）
const BOARD = "#F2F1EA";
const GRID_DOT = "#C9C7BE";
const SILK = "#141613";
const SILK_SOFT = "#3F463F";
const SILK_LABEL = "#5B675F";
const ACCENT = "#B8390F";

// IC の中心。トップの基板（HeroCircuit.tsx。1mm = 32）の絵を CHIP_SCALE 倍して置く
const CHIP_X = 920;
const CHIP_Y = 310;
const CHIP_SCALE = 1.12;

const stops = (list: [number, string, number?][]) =>
  list.map(([at, color, alpha = 1]) => `<stop offset="${at}" stop-color="${color}" stop-opacity="${alpha}"/>`).join("");

// 影は、濃い側から消えていくグラデーションの面で描く（ぼかしは使わない）
const SHADE = stops([[0, "#4A463C", 0.55], [0.35, "#4A463C", 0.275], [1, "#4A463C", 0]]);
// 本体（一辺 2 × 112）の右と下に、幅 w の影を落とす
const shadow = (w: number, cut: number) => {
  const b = 112;
  const l = 2 * b - cut;
  return `<rect x="${b}" y="${cut - b}" width="${w}" height="${l}" fill="url(#sr)"/><rect x="${cut - b}" y="${b}" width="${l}" height="${w}" fill="url(#sb)"/>` +
    `<rect x="${b}" y="${b}" width="${w}" height="${w}" fill="url(#sc)"/><rect x="${b}" y="${cut - b - w}" width="${w}" height="${w}" fill="url(#st)"/>` +
    `<rect x="${cut - b - w}" y="${b}" width="${w}" height="${w}" fill="url(#sl)"/>`;
};

// 背景: 点のグリッド + 右側の IC・LED と、レジストの下の配線（文字は含めない）。光は左上から
function boardSvg() {
  // 1 列 8 本の足（はんだと、曲がった足）。4 つの列に向きを変えて使う
  const rows = [-89.6, -64, -38.4, -12.8, 12.8, 38.4, 64, 89.6];
  const toes = rows.map((y) => `M.6 ${y - 7.7}H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H.6z`).join("");
  const leads = rows.map((y) => `M-1.6 ${y - 5.9}H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6z`).join("");
  const row = (kind: string, at: string) =>
    `<g transform="${at}"><path d="${toes}" fill="url(#toe-${kind})"/><path d="${leads}" fill="url(#lead-${kind})"/></g>`;
  const face = "M-105.6-108.8h211.2l3.2 3.2v211.2l-3.2 3.2h-211.2l-3.2-3.2v-211.2z";
  // 配線は足の高さに合わせる（n は上から何本目か）
  const pinY = (n: number) => CHIP_Y + CHIP_SCALE * rows[n - 1];
  const left = CHIP_X - CHIP_SCALE * 145;
  const right = CHIP_X + CHIP_SCALE * 145;
  const traces =
    `M${left} ${pinY(1)}H736L700 ${pinY(1) - 36}V96M${left} ${pinY(8)}H742L706 ${pinY(8) + 36}V560` +
    `M${right} ${pinY(1)}H1100L1136 ${pinY(1) - 36}V150M${right} ${pinY(5)}H1112L1148 ${pinY(5) + 36}V560M${right} ${pinY(7)}H1090L1116 ${pinY(7) + 26}V500`;
  const vias = [[700, 96], [706, 560], [1148, 560], [1116, 500]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#CFB273"/><circle cx="${x}" cy="${y}" r="5.4" fill="#1D1A12"/>`)
    .join("");
  const linear = (id: string, at: string, list: [number, string, number?][]) => `<linearGradient id="${id}" ${at}>${stops(list)}</linearGradient>`;
  const len = (x2: number) => `gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${x2}" y2="0"`;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs>` +
    `<pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.4" fill="${GRID_DOT}"/></pattern>` +
    `<linearGradient id="sr">${SHADE}</linearGradient><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1">${SHADE}</linearGradient>` +
    `<radialGradient id="sc" cx="0" cy="0" r="1">${SHADE}</radialGradient><radialGradient id="st" cx="0" cy="1" r="1">${SHADE}</radialGradient><radialGradient id="sl" cx="1" cy="0" r="1">${SHADE}</radialGradient>` +
    linear("toe-lit", len(45.3), [[0.3, "#7D807D"], [0.78, "#EEEFEC"], [1, "#B4B6B3"]]) +
    linear("toe-dim", len(45.3), [[0.7, "#737673"], [0.92, "#D5D6D3"], [1, "#959895"]]) +
    linear("lead-lit", len(32), [[0.24, "#CFD0CD"], [0.3, "#F5F5F3"], [0.46, "#E4E5E2"], [0.51, "#8F928F"], [0.58, "#BCBEBB"], [1, "#C5C7C4"]]) +
    linear("lead-dim", len(32), [[0.24, "#D3D4D1"], [0.29, "#6F7270"], [0.46, "#7C7F7E"], [0.52, "#CFD0CD"], [1, "#B0B2AF"]]) +
    linear("body", `x1="0" y1="0" x2=".9" y2="1"`, [[0, "#3A3C3B"], [1, "#212322"]]) +
    linear("dimple", `x1="0" y1="0" x2="1" y2="1"`, [[0.2, "#101111"], [1, "#575958"]]) +
    linear("tin", `x1="0" y1="0" x2="1" y2="0"`, [[0, "#E4E5E1"], [1, "#A9ABA7"]]) +
    `<radialGradient id="sheen" cx=".12" cy=".05" r=".85">${stops([[0, "#FFFFFF", 0.1], [1, "#FFFFFF", 0]])}</radialGradient>` +
    `<radialGradient id="lit">${stops([[0.12, "#FFF9EA"], [0.3, "#FFC491"], [0.55, "#FF6A3A", 0.95], [1, "#FF6A3A", 0]])}</radialGradient>` +
    `</defs>` +
    `<rect width="1200" height="630" fill="${BOARD}"/><rect width="1200" height="630" fill="url(#g)"/>` +
    // 基板の外形線
    `<rect x="14" y="14" width="1172" height="602" rx="18" fill="none" stroke="${SILK_LABEL}" stroke-opacity="0.45" stroke-width="2"/>` +
    // 配線: レジストの下の銅（まわりのすき間と、少し明るい線）。金が見えるのはビアだけ
    `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${traces}" stroke="#E3E1D8" stroke-width="20"/><path d="${traces}" stroke="#FAF9F6" stroke-width="8"/></g>${vias}` +
    // LED: 影 → 錫の電極 → 樹脂 → 光
    `<g transform="translate(1136 110)"><rect x="24" y="-28" width="16" height="72" fill="url(#sr)"/><rect x="-8" y="44" width="32" height="16" fill="url(#sb)"/><rect x="24" y="44" width="16" height="16" fill="url(#sc)"/>` +
    `<rect x="-24" y="-44" width="48" height="88" rx="4" fill="url(#tin)"/><rect x="-22" y="-26" width="44" height="52" fill="#F1EEE2"/><ellipse rx="32" ry="36" fill="url(#lit)"/></g>` +
    // IC: 影 → 足 → 縁の斜面 → 上の面 → 1 番ピンのくぼみ（刻印は satori 側で重ねる）
    `<g transform="translate(${CHIP_X} ${CHIP_Y}) scale(${CHIP_SCALE})">${shadow(30.4, 30.4)}` +
    row("lit", "translate(-112 0) scale(-1 1)") + row("lit", "translate(0 -112) rotate(-90)") + row("dim", "translate(112 0)") + row("dim", "translate(0 112) rotate(90) scale(1 -1)") +
    shadow(10.2, 10.2) +
    `<path fill="#141515" d="M-110.1-112h220.2l1.9 1.9v220.2l-1.9 1.9h-220.2l-1.9-1.9v-220.2z"/><path fill="#525453" d="M-112 108.2v-216.4l3.8-3.8h216.4l.6 3.2h-217.6v217.6z"/>` +
    `<path fill="url(#body)" d="${face}"/><path fill="url(#sheen)" d="${face}"/>` +
    `<circle cx="-84.8" cy="-84.8" r="11.5" fill="url(#dimple)"/><circle cx="-84.8" cy="-84.8" r="9.6" fill="#232424"/></g>` +
    `</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

async function font(file: string) {
  return readFile(path.join(FONT_DIR, file));
}

// title: 作品名（省略時はトップ用の名前）。titleLines: 日本語の作品名を行ごとに分けたもの（任意）。
// 日本語（ASCII 以外）の作品名は Chakra Petch に字形が無いので、日本語フォント（Zen Kaku Gothic New Bold）で描く。
// 全角は幅が広く、120px のままだと右の配線にかかるため 100px にし、行は titleLines の区切りで分ける
export async function ogImage({ title, titleLines }: { title?: string; titleLines?: string[] } = {}) {
  const [chakra, mono, zen] = await Promise.all([
    font("ChakraPetch-Bold.ttf"),
    font("JetBrainsMono-Regular.ttf"),
    font("ZenKakuGothicNew-Bold.ttf"),
  ]);
  const background = boardSvg();
  const mainText = title ?? "Riku Umezawa";
  // 作品名が長いときは少し小さく（TrailDrop など 9 文字までは 120px）
  const mainSize = mainText.length > 9 ? 96 : 120;
  const mainLines = titleLines ?? [mainText];
  const isJapanese = mainLines.some((line) => /[^\x20-\x7E]/.test(line));

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          position: "relative",
          fontFamily: "JetBrains Mono",
          color: SILK,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={background} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} alt="" />
        {/* IC の印字（トップの U1 と同じ 2 行。型番と、日付コード・ロット。文字の大きさの比もそろえる） */}
        <div
          style={{
            position: "absolute",
            left: CHIP_X - 140,
            top: CHIP_Y - 130,
            width: 280,
            height: 260,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#A3A49F",
          }}
        >
          <div style={{ fontFamily: "Chakra Petch", fontWeight: 700, fontSize: 44 }}>UMZW-29</div>
          <div style={{ fontSize: 25, color: "#8F918C", letterSpacing: 0.4 }}>2611 L29A7</div>
        </div>
        {/* 左の文字 */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 0,
            height: 630,
            width: 640,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 18, letterSpacing: 6, color: SILK_LABEL }}>RU-PORTFOLIO · REV 2026.11</div>
          {isJapanese ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Zen Kaku Gothic New",
                fontWeight: 700,
                fontSize: 100,
                lineHeight: 1.15,
                marginTop: 16,
              }}
            >
              {mainLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
          ) : (
            <div
              style={{
                fontFamily: "Chakra Petch",
                fontWeight: 700,
                fontSize: mainSize,
                lineHeight: 1.05,
                marginTop: 16,
                letterSpacing: -2,
              }}
            >
              {mainText}
            </div>
          )}
          <div style={{ fontSize: 22, letterSpacing: 8, color: ACCENT, marginTop: 22 }}>
            {title ? "CASE STUDY" : "FRONT-END DEVELOPER"}
          </div>
          <div style={{ fontFamily: "Zen Kaku Gothic New", fontWeight: 700, fontSize: 34, color: SILK_SOFT, marginTop: 26 }}>
            {title ? "Riku Umezawa のポートフォリオ" : "フッ軽エンジニア"}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Chakra Petch", data: chakra, weight: 700, style: "normal" },
        { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
        { name: "Zen Kaku Gothic New", data: zen, weight: 700, style: "normal" },
      ],
    },
  );
}
