"use client"; // 状態は持たない。サーバー部品のままだと絵のデータが HTML に 2 回入る（表示用と引き継ぎ用）ので、HTML を軽くするために付けている

// ＝＝＝ Hero 右列: マイコン U1 のまわりの基板（真上から撮った写真のような見た目）。色と演出は globals.css の .hero-circuit 配下 ＝＝＝
// 寸法は KiCad の標準フットプリントに合わせ、すべて同じ縮尺（1mm = 32）で置く。基板は 18.8×16.3mm
//   U1: LQFP-32 7×7mm・0.8mm ピッチ（パッド 1.5×0.5） / Y1: 3225（4 端子） / C3・D1・D2: 0805（2012） / 抵抗: 0603（1608） / ほかのコンデンサ: 0402（1005） / J2: 1.27mm ピッチの 1×4
//
// 回路（U1 は左上が 1 番ピンで、反時計回りに 32 番まで）
//   電源: 1 番・17 番 = +3V3、16 番・32 番 = GND。電源ピンごとに 100nF（C2・C4）をすぐそばに、その隣に 1µF（C8・C9）、10µF（C3）を入口に 1 つ
//   水晶: 5 番 XIN・6 番 XOUT ― Y1（1・3 番端子が水晶、2・4 番は GND）。両側から C5・C6 で GND へ
//   リセット: 9 番 RST を R7 10k で +3V3 にプルアップ、C7 100nF で GND へ
//   書き込み: 24 番 SWCLK・23 番 SWDIO → J2（3V3 / CLK / DIO / GND）
//   LED: 21 番 OUT1 → R5 330 → D1 → GND、19 番 OUT2 → R6 330 → D2 → GND（(3.3V − 2.0V) / 330Ω ≒ 4mA）
//   I2C: 11 番 SCL・12 番 SDA を R4・R3 4k7 で +3V3 にプルアップし、テストポイント TP1・TP2 へ
//   29 番 BTN は TP3、27 番 INT は TP4 へ（プルアップは BTN がスパインの R1、INT が R2）。ほかは使っていない入出力（PA・PB）
//
// 見た目の決まり
//   光は左上から。影は部品の高さに合わせた幅で、右と下へ消える（ぼかしは使わず、グラデーションの面 5 枚で描く）
//   配線と GND のベタはレジストの下にあるので、基板より少し明るい色で描く。金色が見えるのは、はんだの付いていないパッド（J2・テストポイント・取り付け穴）と部品のそばのビアだけ
//   部品は 1° 以内で少しずつ傾ける（実装機で載せた実物のばらつき）
// 絵は「同じ見た目のものを 1 本の path にまとめる」ことで要素の数を抑えている（座標は配線の検査に通した値）

const MONO = "var(--font-jetbrains), 'JetBrains Mono', monospace";

// ＝＝ 基板 ＝＝
const boardShape = "M652 40H1188A32 32 0 0 1 1220 72V528A32 32 0 0 1 1188 560H652A32 32 0 0 1 620 528V72A32 32 0 0 1 652 40z";
// ＝＝ F.Cu ＝＝
const pour = "M652 49H1188a23 23 0 0 1 23 23V528a23 23 0 0 1-23 23H652a23 23 0 0 1-23-23V72a23 23 0 0 1 23-23z";
// ピンの列のまわりのすき間（1 本の帯）
const rowGaps = "M760 188.8l60.8 0l0 208l-60.8 0zM1027.2 188.8l60.8 0l0 208l-60.8 0zM820 128.8l208 0l0 60.8l-208 0zM820 396l208 0l0 60.8l-208 0z";
// 配線とベタの間のすき間（配線の幅 + 0.2mm × 2）: [太さ, 経路]
const gaps: [number, string][] = [
  [25.6, "M650.4 243.2L660 233.6L660 209.6M672.8 243.2L660 230.4L660 209.6M660 209.6L666.4 203.2L703.2 203.2M703.2 203.2L733.6 203.2M733.6 203.2L791.2 203.2M1167.2 382.4L1132 382.4M1132 382.4L1101.6 382.4M1101.6 382.4L1058.4 382.4"],
  [17.6, "M791.2 305.6L740 305.6L725.6 291.2M725.6 291.2L728.8 288L728.8 246.4M791.2 331.2L770.4 331.2L757.6 344L757.6 368L751.2 374.4L684 374.4L655.2 345.6M655.2 345.6L656.8 347.2L656.8 401.6M885.6 426.4L885.6 523.2L879.2 529.6M911.2 426.4L911.2 523.2L917.6 529.6M867.2 488L885.6 488M931.2 488L911.2 488M834.4 425.6L786.4 473.6L757.6 473.6M757.6 473.6L757.6 515.2M1122.4 164.8L1176.8 164.8M1122.4 286.4L1124 284.8L1176.8 284.8M1058.4 331.2L1064.8 337.6L1122.4 337.6M1058.4 280L1077.6 280L1122.4 235.2L1122.4 219.2M1058.4 228.8L1077.6 228.8L1095.2 211.2L1095.2 78.4M1058.4 203.2L1053.6 198.4L1053.6 78.4M962.4 160L957.6 155.2L957.6 91.2M911.2 160L911.2 107.2L895.2 91.2M898.4 449.6V523.2M1096.8 164.8V244.8"],
  [20.8, "M704.8 473.6L674.4 473.6M815.2 488L807.2 496L807.2 526.4M984.8 488L1013.6 488"],
];
// GND のパッドとベタをつなぐ細い腕（サーマル）
const spokes = "M1013.6 426.4L1013.6 462.6M834.4 159.2L834.4 123M632.8 148.8H695.4M660 120.6V177M681.1 172.5H725.3M703.2 151.4V193.6M711.5 172.5H755.7M733.6 151.4V193.6M691 345.6H760.2M725.6 314.2V377M632.8 291.2H689.8M655.2 259.8V322.6M676.3 246.4H718.6M697.4 224.3V268.5M667 401.6H709.3M688.2 379.5V423.7M705.1 515.2H747.4M726.2 493.1V537.3M1142.2 225.2H1207.2M1176.8 197.4V253M1142.2 345.2H1207.2M1176.8 317.4V373M1079.5 413.1H1123.7M1101.6 392V434.2M1109.9 413.1H1154.1M1132 392V434.2M1107.4 78.4H1163.7M1135.5 52.8V106.6M632.8 89.6H720.2M672.8 52.8V137M1116.6 504H1207.2M1164 456.6V547.2";
// 配線: [現れる順, 太さ, 経路]
const traces: [string, number, string][] = [
  ["t1", 12.8, "M650.4 243.2L660 233.6L660 209.6M672.8 243.2L660 230.4L660 209.6M660 209.6L666.4 203.2L703.2 203.2M703.2 203.2L733.6 203.2M733.6 203.2L791.2 203.2M1167.2 382.4L1132 382.4M1132 382.4L1101.6 382.4M1101.6 382.4L1058.4 382.4"],
  ["t2", 4.8, "M791.2 305.6L740 305.6L725.6 291.2M725.6 291.2L728.8 288L728.8 246.4M791.2 331.2L770.4 331.2L757.6 344L757.6 368L751.2 374.4L684 374.4L655.2 345.6M655.2 345.6L656.8 347.2L656.8 401.6M1122.4 164.8L1176.8 164.8M1058.4 280L1077.6 280L1122.4 235.2L1122.4 219.2"],
  ["t4", 4.8, "M885.6 426.4L885.6 523.2L879.2 529.6M911.2 426.4L911.2 523.2L917.6 529.6M867.2 488L885.6 488M931.2 488L911.2 488M962.4 160L957.6 155.2L957.6 91.2M911.2 160L911.2 107.2L895.2 91.2"],
  ["t4", 8, "M815.2 488L807.2 496L807.2 526.4M984.8 488L1013.6 488"],
  ["t3", 4.8, "M834.4 425.6L786.4 473.6L757.6 473.6M757.6 473.6L757.6 515.2M1122.4 286.4L1124 284.8L1176.8 284.8M1058.4 331.2L1064.8 337.6L1122.4 337.6M1058.4 228.8L1077.6 228.8L1095.2 211.2L1095.2 78.4M1058.4 203.2L1053.6 198.4L1053.6 78.4"],
  ["t3", 8, "M704.8 473.6L674.4 473.6"],
];
const teardrops = "M655.1 247.9L664.5 238.1L655.5 229.1L645.7 238.5zM677.5 238.5L666.6 228L657.6 237L668.1 247.9zM1167.2 375.8L1152.1 376L1152.1 388.8L1167.2 389zM674.4 480.2L689.5 477.6L689.5 469.6L674.4 467zM813.8 526.4L811.2 511.3L803.2 511.3L800.6 526.4zM1013.6 481.4L998.5 484L998.5 492L1013.6 494.6zM1080.5 78.4L1092.8 112L1097.6 112L1109.9 78.4zM1038.9 78.4L1051.2 112L1056 112L1068.3 78.4zM942.9 91.2L955.2 124.8L960 124.8L972.3 91.2zM884.8 101.6L909.5 108.9L912.9 105.5L905.6 80.8z";
// ビア: 部品のそばのものは金めっきが見え、ベタを縫うもの（tented）はレジストで覆う
const vias = "M650.4 243.2h0M672.8 243.2h0M674.4 473.6h0M807.2 526.4h0M1013.6 488h0M1167.2 382.4h0M725.6 145.6h0M834.4 123.2h0M1074.4 142.4h0M1101.6 436.8h0M1132 436.8h0M711.2 401.6h0M698.4 515.2h0M1013.6 464.6h0M1176.8 251.8h0M680.8 265.6h0";
const tented = "M642.4 537.6h0M723.7 62.4h0M764.3 62.4h0M805 62.4h0M1008.2 537.6h0M1048.8 537.6h0M1089.4 537.6h0M1197.6 103h0M642.4 428.2h0M1197.6 428.2h0M642.4 468.8h0M1077.6 499.2h0M1037 156.8h0M773.6 99.2h0M1077.9 463.4h0M760.5 432.3h0M1049.8 424.3h0M804 429.8h0M1109 482.2h0M653.3 503.7h0M702.9 443.2h0M1077.6 180.8h0M748.6 226.9h0M725.3 107.5h0M802.1 152.3h0M1171.4 454.4h0";
// 上のうち、まわりにすき間のいるもの（GND 以外）
const viaGaps = "M650.4 243.2h0M672.8 243.2h0M674.4 473.6h0M807.2 526.4h0M1013.6 488h0M1167.2 382.4h0";
const pads = "M769 195.2l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM769 220.8l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM769 246.4l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM769 272l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM769 297.6l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM769 323.2l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM769 348.8l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM769 374.4l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM829 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM854.6 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM880.2 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM905.8 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM931.4 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM957 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM982.6 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM1008.2 402.4l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM1036.2 374.4l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1036.2 348.8l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1036.2 323.2l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1036.2 297.6l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1036.2 272l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1036.2 246.4l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1036.2 220.8l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1036.2 195.2l42.8 0l2.6 2.6l0 10.8l-2.6 2.6l-42.8 0l-2.6-2.6l0-10.8zM1008.2 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM982.6 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM957 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM931.4 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM905.8 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM880.2 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM854.6 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM829 135.2l10.8 0l2.6 2.6l0 42.8l-2.6 2.6l-10.8 0l-2.6-2.6l0-42.8zM639.4 193.6l41.2 0l2.6 2.6l0 26.8l-2.6 2.6l-41.2 0l-2.6-2.6l0-26.8zM639.4 132.8l41.2 0l2.6 2.6l0 26.8l-2.6 2.6l-41.2 0l-2.6-2.6l0-26.8zM695.8 194.2l14.8 0l2.5 2.6l0 12.8l-2.5 2.6l-14.8 0l-2.5-2.6l0-12.8zM695.8 163.5l14.8 0l2.5 2.6l0 12.8l-2.5 2.5l-14.8 0l-2.5-2.5l0-12.8zM726.2 194.2l14.8 0l2.5 2.6l0 12.8l-2.5 2.6l-14.8 0l-2.5-2.6l0-12.8zM726.2 163.5l14.8 0l2.5 2.6l0 12.8l-2.5 2.5l-14.8 0l-2.5-2.5l0-12.8zM635.4 326.4l39.6 0l2.6 2.6l0 33.2l-2.6 2.6l-39.6 0l-2.6-2.6l0-33.2zM705.8 326.4l39.6 0l2.6 2.6l0 33.2l-2.6 2.6l-39.6 0l-2.6-2.6l0-33.2zM705.8 272l39.6 0l2.6 2.6l0 33.2l-2.6 2.6l-39.6 0l-2.6-2.6l0-33.2zM635.4 272l39.6 0l2.6 2.6l0 33.2l-2.6 2.6l-39.6 0l-2.6-2.6l0-33.2zM721.8 236.5l12.8 0l2.5 2.5l0 14.8l-2.5 2.5l-12.8 0l-2.6-2.5l0-14.8zM691 236.5l12.8 0l2.6 2.5l0 14.8l-2.6 2.5l-12.8 0l-2.5-2.5l0-14.8zM651 391.7l12.8 0l2.6 2.5l0 14.8l-2.6 2.5l-12.8 0l-2.5-2.5l0-14.8zM681.8 391.7l12.8 0l2.5 2.5l0 14.8l-2.5 2.5l-12.8 0l-2.6-2.5l0-14.8zM746.6 458.4l20.4 0l2.6 2.6l0 25.2l-2.6 2.6l-20.4 0l-2.6-2.6l0-25.2zM693.8 458.4l20.4 0l2.6 2.6l0 25.2l-2.6 2.6l-20.4 0l-2.6-2.6l0-25.2zM750.6 505.3l12.8 0l2.5 2.5l0 14.8l-2.5 2.5l-12.8 0l-2.6-2.5l0-14.8zM719.8 505.3l12.8 0l2.6 2.5l0 14.8l-2.6 2.5l-12.8 0l-2.5-2.5l0-14.8zM857 472.8l20.4 0l2.6 2.6l0 25.2l-2.6 2.6l-20.4 0l-2.6-2.6l0-25.2zM804.2 472.8l20.4 0l2.6 2.6l0 25.2l-2.6 2.6l-20.4 0l-2.6-2.6l0-25.2zM921 472.8l20.4 0l2.6 2.6l0 25.2l-2.6 2.6l-20.4 0l-2.6-2.6l0-25.2zM973.8 472.8l20.4 0l2.6 2.6l0 25.2l-2.6 2.6l-20.4 0l-2.6-2.6l0-25.2zM1109.8 205.6l25.2 0l2.6 2.6l0 20.4l-2.6 2.6l-25.2 0l-2.6-2.6l0-20.4zM1109.8 152.8l25.2 0l2.6 2.6l0 20.4l-2.6 2.6l-25.2 0l-2.6-2.6l0-20.4zM1109.8 325.6l25.2 0l2.6 2.6l0 20.4l-2.6 2.6l-25.2 0l-2.6-2.6l0-20.4zM1109.8 272.8l25.2 0l2.6 2.6l0 20.4l-2.6 2.6l-25.2 0l-2.6-2.6l0-20.4zM1157 209.6l39.6 0l2.6 2.6l0 26l-2.6 2.6l-39.6 0l-2.6-2.6l0-26zM1157 149.6l39.6 0l2.6 2.6l0 26l-2.6 2.6l-39.6 0l-2.6-2.6l0-26zM1157 329.6l39.6 0l2.6 2.6l0 26l-2.6 2.6l-39.6 0l-2.6-2.6l0-26zM1157 269.6l39.6 0l2.6 2.6l0 26l-2.6 2.6l-39.6 0l-2.6-2.6l0-26zM1094.2 373.4l14.8 0l2.5 2.6l0 12.8l-2.5 2.6l-14.8 0l-2.5-2.6l0-12.8zM1094.2 404.2l14.8 0l2.5 2.5l0 12.8l-2.5 2.6l-14.8 0l-2.5-2.6l0-12.8zM1124.6 373.4l14.8 0l2.5 2.6l0 12.8l-2.5 2.6l-14.8 0l-2.5-2.6l0-12.8zM1124.6 404.2l14.8 0l2.5 2.5l0 12.8l-2.5 2.6l-14.8 0l-2.5-2.6l0-12.8z";
const roundPads = "M1000.2 62.4l26.8 0l2.6 2.6l0 26.8l-2.6 2.6l-26.8 0l-2.6-2.6l0-26.8zM1038.2 78.4a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM1078.9 78.4a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM1119.5 78.4a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM637.6 89.6a35.2 35.2 0 1 0 70.4 0a35.2 35.2 0 1 0 -70.4 0zM1128.8 504a35.2 35.2 0 1 0 70.4 0a35.2 35.2 0 1 0 -70.4 0zM863.2 529.6a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM901.6 529.6a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM879.2 91.2a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM941.6 91.2a16 16 0 1 0 32 0a16 16 0 1 0 -32 0z";
// 向こう側が見える穴（J2 と取り付け穴）: [x, y, 半径]
const holes = [[1013.6,78.4,10.6],[1054.2,78.4,10.6],[1094.9,78.4,10.6],[1135.5,78.4,10.6],[672.8,89.6,24],[1164,504,24]];
// 起動の順に光る線（電源・リセット・水晶・LED の出力）
const live = {
  power: "M650.4 243.2L660 233.6L660 209.6M672.8 243.2L660 230.4L660 209.6M660 209.6L666.4 203.2L703.2 203.2M703.2 203.2L733.6 203.2M733.6 203.2L791.2 203.2M1167.2 382.4L1132 382.4M1132 382.4L1101.6 382.4M1101.6 382.4L1058.4 382.4",
  reset: "M834.4 425.6L786.4 473.6L757.6 473.6M757.6 473.6L757.6 515.2",
  xin: "M791.2 305.6L740 305.6L725.6 291.2M725.6 291.2L728.8 288L728.8 246.4",
  xout: "M791.2 331.2L770.4 331.2L757.6 344L757.6 368L751.2 374.4L684 374.4L655.2 345.6M655.2 345.6L656.8 347.2L656.8 401.6",
  out1: "M1122.4 164.8L1176.8 164.8M1058.4 280L1077.6 280L1122.4 235.2L1122.4 219.2",
  out2: "M1122.4 286.4L1124 284.8L1176.8 284.8M1058.4 331.2L1064.8 337.6L1122.4 337.6",
};
// ＝＝ B.Cu ＝＝ 表のビアどうしを裏でつなぐ +3V3。水晶の下は通さない（裏の残りは GND のベタ）
const backTraces = "M650.4 243.2L672.8 243.2M672.8 243.2L837.6 78.4L1013.6 78.4M1167.2 382.4L1013.6 228.8L1013.6 78.4M1167.2 382.4L1125.6 382.4L1020 488L1013.6 488M1013.6 488L975.2 526.4L807.2 526.4M807.2 526.4L754.4 473.6L674.4 473.6";

// ＝＝ 部品 ＝＝
// 抵抗・コンデンサ・LED の台: [種類（下の defs の id）, 置く場所と向き]
const chips: [string, string][] = [
  ["c0805","translate(660 178.6) rotate(-89.3) scale(-1 1)"],
  ["c0402","translate(703.1 188.7) rotate(-90.9) scale(-1 1)"],
  ["c0402","translate(734.5 187.7) rotate(-90.5) scale(-1 1)"],
  ["c0402","translate(713.2 246.8) rotate(-1)"],
  ["c0402","translate(672.7 401.3) rotate(0.8)"],
  ["r0603","translate(731.3 473.5) rotate(-0.3)"],
  ["c0402","translate(742.4 515.8) rotate(-0.4)"],
  ["r0603","translate(841.1 488.3) rotate(-0.5)"],
  ["r0603","translate(957.6 487.6) rotate(0.6)"],
  ["r0603","translate(1121.5 192.1) rotate(-89.8) scale(-1 1)"],
  ["r0603","translate(1123.3 312.7) rotate(-90.6) scale(-1 1)"],
  ["d0805","translate(1177.6 194.8) rotate(-90.1) scale(-1 1)"],
  ["d0805","translate(1176.9 315.3) rotate(-89.2) scale(-1 1)"],
  ["c0402","translate(1100.9 398.4) rotate(-91) scale(-1 1)"],
  ["c0402","translate(1132.4 397.5) rotate(-89.1) scale(-1 1)"],
];
// 抵抗の印字: [文字, x, y, 傾き]
const prints: [string, number, number, string][] = [["103",731.3,473.5,"-0.3"],["472",841.1,488.3,"-0.5"],["472",957.6,487.6,"0.6"],["331",1121.5,192.1,"90.2"],["331",1123.3,312.7,"89.4"]];
const leds = [{x: 1177.6,y: 194.8,a: -0.1},{x: 1176.9,y: 315.3,a: 0.8}];
// U1 の足 1 列（8 本。外向きが右）: はんだの裾と、足
const toes = "M0.6 -97.3H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6zM0.6 -71.7H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6zM0.6 -46.1H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6zM0.6 -20.5H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6zM0.6 5.1H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6zM0.6 30.7H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6zM0.6 56.3H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6zM0.6 81.9H41.4q3.8 0 3.8 3.8v7.7q0 3.8-3.8 3.8H0.6z";
const leads = "M-1.6 -95.5H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6zM-1.6 -69.9H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6zM-1.6 -44.3H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6zM-1.6 -18.7H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6zM-1.6 6.9H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6zM-1.6 32.5H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6zM-1.6 58.1H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6zM-1.6 83.7H30.4q1.6 0 1.6 1.6v8.6q0 1.6-1.6 1.6H-1.6z";
// 列ごとの [光の当たり方, 向き]
const leadRows: [string, string][] = [
  ["lit", "translate(812 292.8) scale(-1 1)"],
  ["lit", "translate(924 180.8) rotate(-90)"],
  ["dim", "translate(1036 292.8)"],
  ["dim", "translate(924 404.8) rotate(90) scale(1 -1)"],
];
const bodyFace = "M818.4 184l211.2 0l3.2 3.2l0 211.2l-3.2 3.2l-211.2 0l-3.2-3.2l0-211.2z";
// 本体の縁の斜面（右と下は光が当たらない）
const bevelDim = "M813.9 180.8l220.2 0l1.9 1.9l0 220.2l-1.9 1.9l-220.2 0l-1.9-1.9l0-220.2z";
const bevelLit = "M812 401l0-216.4l3.8-3.8l216.4 0l0.6 3.2l-217.6 0l0 217.6z";

// ＝＝ F.SilkS ＝＝ 外形線・1 番ピンの印・部品番号・J2 のピン名だけ
const outlines = "M1145.4 160V249.6H1163.4M1190.2 249.6H1208.2V160M1145.4 280V369.6H1208.2V280M1041.8 188.2V175H1028.6M1041.8 397.4V410.6H1028.6M806.2 397.4V410.6H819.4M989.3 54.1H1159.8V102.7H989.3z";
const pin1Mark = "M755.2 203.2a4.8 4.8 0 1 0 9.6 0a4.8 4.8 0 1 0 -9.6 0z";
// 部品番号と J2 のピン名（高さ 0.42mm と 0.38mm）。絵ではなく文字で置く
const refs: [string, number, number][] = [["U1",792,181.9],["C5",751.2,253.1],["C9",1157.6,422.7],["D2",1194.4,392.3],["C4",1071.8,412.5],["C2",749.6,154.2],["C8",703.2,230.1],["C3",698.3,150.7],["C6",672.8,439],["Y1",655.2,267.5],["R7",730.4,453.9],["C7",785.8,521.9],["TP1",837.1,536.3],["TP2",959.7,536.3],["R5",1122.4,148.3],["R6",1138.4,263.5],["R4",840.8,468.3],["R3",957.6,468.3],["D1",1176.8,143.5],["J2",1180.4,85.1],["TP3",895.2,70.7],["TP4",957.6,70.7]];
const pinRefs: [string, number, number][] = [["3V3",1013.6,121.3],["CLK",1054.2,121.3],["DIO",1094.9,121.3],["GND",1135.5,121.3]];

// ＝＝ プローブの当たり判定 ＝＝ ネットごとの透明な太い線と、パッドの面（IC のピンは番号と名前つき）
const netHits: [string, string][] = [
  ["+3V3", "M650.4 243.2L660 233.6L660 209.6M672.8 243.2L660 230.4L660 209.6M660 209.6L666.4 203.2L703.2 203.2M703.2 203.2L733.6 203.2M733.6 203.2L791.2 203.2M1167.2 382.4L1132 382.4M1132 382.4L1101.6 382.4M1101.6 382.4L1058.4 382.4M704.8 473.6L674.4 473.6M815.2 488L807.2 496L807.2 526.4M984.8 488L1013.6 488M650.4 243.2h.1M672.8 243.2h.1M674.4 473.6h.1M807.2 526.4h.1M1013.6 488h.1M1167.2 382.4h.1"],
  ["XIN", "M791.2 305.6L740 305.6L725.6 291.2M725.6 291.2L728.8 288L728.8 246.4"],
  ["XOUT", "M791.2 331.2L770.4 331.2L757.6 344L757.6 368L751.2 374.4L684 374.4L655.2 345.6M655.2 345.6L656.8 347.2L656.8 401.6"],
  ["SCL", "M885.6 426.4L885.6 523.2L879.2 529.6M867.2 488L885.6 488"],
  ["SDA", "M911.2 426.4L911.2 523.2L917.6 529.6M931.2 488L911.2 488"],
  ["RST", "M834.4 425.6L786.4 473.6L757.6 473.6M757.6 473.6L757.6 515.2"],
  ["LED1", "M1122.4 164.8L1176.8 164.8"],
  ["LED2", "M1122.4 286.4L1124 284.8L1176.8 284.8"],
  ["OUT2", "M1058.4 331.2L1064.8 337.6L1122.4 337.6"],
  ["OUT1", "M1058.4 280L1077.6 280L1122.4 235.2L1122.4 219.2"],
  ["SWDIO", "M1058.4 228.8L1077.6 228.8L1095.2 211.2L1095.2 78.4"],
  ["SWCLK", "M1058.4 203.2L1053.6 198.4L1053.6 78.4"],
  ["INT", "M962.4 160L957.6 155.2L957.6 91.2"],
  ["BTN", "M911.2 160L911.2 107.2L895.2 91.2"],
  ["GND", "M725.6 145.6h.1M834.4 123.2h.1M1074.4 142.4h.1M1101.6 436.8h.1M1132 436.8h.1M711.2 401.6h.1M698.4 515.2h.1M1013.6 464.6h.1M1176.8 251.8h.1M680.8 265.6h.1"],
];
const padHits: [string, string][] = [
  ["+3V3", "M636.8 193.6h46.4v32h-46.4zM693.3 194.2h19.8v17.9h-19.8zM723.7 194.2h19.8v17.9h-19.8zM691.2 458.4h25.6v30.4h-25.6zM801.6 472.8h25.6v30.4h-25.6zM971.2 472.8h25.6v30.4h-25.6zM1091.7 373.4h19.8v17.9h-19.8zM1122.1 373.4h19.8v17.9h-19.8zM997.6 62.4h32v32h-32z"],
  ["GND", "M636.8 132.8h46.4v32h-46.4zM693.3 163.5h19.8v17.9h-19.8zM723.7 163.5h19.8v17.9h-19.8zM703.2 326.4h44.8v38.4h-44.8zM632.8 272h44.8v38.4h-44.8zM688.5 236.5h17.9v19.8h-17.9zM679.2 391.7h17.9v19.8h-17.9zM717.3 505.3h17.9v19.8h-17.9zM1154.4 209.6h44.8v31.2h-44.8zM1154.4 329.6h44.8v31.2h-44.8zM1091.7 404.2h19.8v17.9h-19.8zM1122.1 404.2h19.8v17.9h-19.8zM1119.5 62.4h32v32h-32zM637.6 54.4h70.4v70.4h-70.4zM1128.8 468.8h70.4v70.4h-70.4z"],
  ["XOUT", "M632.8 326.4h44.8v38.4h-44.8zM648.5 391.7h17.9v19.8h-17.9z"],
  ["XIN", "M703.2 272h44.8v38.4h-44.8zM719.2 236.5h17.9v19.8h-17.9z"],
  ["RST", "M744 458.4h25.6v30.4h-25.6zM748 505.3h17.9v19.8h-17.9z"],
  ["SCL", "M854.4 472.8h25.6v30.4h-25.6zM863.2 513.6h32v32h-32z"],
  ["SDA", "M918.4 472.8h25.6v30.4h-25.6zM901.6 513.6h32v32h-32z"],
  ["OUT1", "M1107.2 205.6h30.4v25.6h-30.4z"],
  ["LED1", "M1107.2 152.8h30.4v25.6h-30.4zM1154.4 149.6h44.8v31.2h-44.8z"],
  ["OUT2", "M1107.2 325.6h30.4v25.6h-30.4z"],
  ["LED2", "M1107.2 272.8h30.4v25.6h-30.4zM1154.4 269.6h44.8v31.2h-44.8z"],
  ["SWCLK", "M1038.2 62.4h32v32h-32z"],
  ["SWDIO", "M1078.9 62.4h32v32h-32z"],
  ["BTN", "M879.2 75.2h32v32h-32z"],
  ["INT", "M941.6 75.2h32v32h-32z"],
];
// U1 のピン名（1〜32 番）。PA・PB は使っていない汎用の入出力で、どこにもつながない（NC）
const pinNames = "VCC PA0 PA1 PA2 XIN XOUT PA3 PA4 RST PA5 SCL SDA PA6 PA7 PB0 GND VCC PB1 OUT2 PB2 OUT1 PB3 SWDIO SWCLK PB4 PB5 INT PB6 BTN PB7 PB8 GND".split(" ");
// 1 番から順に、左の辺を下へ、下の辺を右へ、右の辺を上へ、上の辺を左へ
const pinRect = (i: number) => {
  const k = (i % 8) * 25.6;
  switch (Math.floor(i / 8)) {
    case 0: return { x: 766.4, y: 195.2 + k, width: 48, height: 16 };
    case 1: return { x: 826.4 + k, y: 402.4, width: 16, height: 48 };
    case 2: return { x: 1033.6, y: 374.4 - k, width: 48, height: 16 };
    default: return { x: 1005.6 - k, y: 135.2, width: 16, height: 48 };
  }
};
const round1 = (v: number) => Math.round(v * 10) / 10;
export default function HeroCircuit() {
  return (
    <svg viewBox="620 40 600 520" style={{ display: "block", width: "100%", height: "auto", overflow: "visible" }} aria-hidden="true">
      <defs>
        <radialGradient id="led-glow-grad">
          <stop offset=".2" stopColor="var(--led-glow)" stopOpacity=".55" />
          <stop offset=".5" stopColor="var(--led-glow)" stopOpacity=".18" />
          <stop offset="1" stopColor="var(--led-glow)" stopOpacity="0" />
        </radialGradient>
        {/* 点いた LED: 発光点は白く飛び、樹脂の中、台の順にうすく広がる */}
        <radialGradient id="led-lit">
          <stop offset=".12" stopColor="#FFF9EA" />
          <stop offset=".3" stopColor="#FFC491" />
          <stop offset=".55" stopColor="#FF6A3A" stopOpacity=".95" />
          <stop offset="1" stopColor="#FF6A3A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lens" cx=".36" cy=".3" r=".75">
          <stop stopColor="#fbf7ea" />
          <stop offset="1" stopColor="#cfc6aa" />
        </radialGradient>
        {/* 影: 部品のきわが濃く、外へなめらかに消える（右・下の帯と、角 3 つ） */}
        <linearGradient id="sh-r">
          <stop className="sh-a" />
          <stop className="sh-b" offset=".35" />
          <stop className="sh-z" offset="1" />
        </linearGradient>
        <linearGradient id="sh-b" href="#sh-r" x2="0" y2="1" />
        <radialGradient id="sh-c" href="#sh-r" cx="0" cy="0" r="1" />
        <radialGradient id="sh-t" href="#sh-r" cx="0" cy="1" r="1" />
        <radialGradient id="sh-l" href="#sh-r" cx="1" cy="0" r="1" />
        {/* 基板全体のつや: 左上から右下へ 1 つだけ */}
        <linearGradient id="gloss" x2="1" y2=".9">
          <stop className="gloss-a" stopColor="#fff" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop className="gloss-c" offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id="gold" x2="1" y2="1">
          <stop stopColor="#e0ca95" />
          <stop offset="1" stopColor="#b6965a" />
        </linearGradient>
        {/* 穴: 左上の内側に影、右下の内壁に光 */}
        <radialGradient id="hole-dim" cx=".66" cy=".68" r=".78">
          <stop offset=".55" stopOpacity="0" />
          <stop offset="1" stopOpacity=".55" />
        </radialGradient>
        <linearGradient id="hole-lit" x2="1" y2="1">
          <stop offset=".3" stopColor="#5e4b25" />
          <stop offset=".85" stopColor="#f0dcab" />
        </linearGradient>
        <linearGradient id="ic-body" x2=".9" y2="1">
          <stop stopColor="#3a3c3b" />
          <stop offset="1" stopColor="#212322" />
        </linearGradient>
        <radialGradient id="ic-sheen" cx=".12" cy=".05" r=".85">
          <stop stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dimple" x2="1" y2="1">
          <stop offset=".2" stopColor="#101111" />
          <stop offset="1" stopColor="#575958" />
        </linearGradient>
        {/* 水晶のふた: つやの弱いニッケル色に、広くぼけた照り返しが 1 つ */}
        <linearGradient id="can" x2="1" y2=".75">
          <stop stopColor="#c6c6c1" />
          <stop offset=".36" stopColor="#e2e2de" />
          <stop offset=".54" stopColor="#bbbcb7" />
          <stop offset="1" stopColor="#9d9e9a" />
        </linearGradient>
        {/* 錫の電極・セラミック・抵抗のガラス・LED の台: 上面はほぼ平ら */}
        <linearGradient id="tin" x2="0" y2="1">
          <stop stopColor="#d6d6d2" />
          <stop offset="1" stopColor="#b1b2ae" />
        </linearGradient>
        <linearGradient id="ceramic" x2="0" y2="1">
          <stop stopColor="#c3a781" />
          <stop offset=".15" stopColor="#b0936d" />
          <stop offset="1" stopColor="#947852" />
        </linearGradient>
        <linearGradient id="glass" x2=".25" y2="1">
          <stop stopColor="#2c2e2e" />
          <stop offset="1" stopColor="#171818" />
        </linearGradient>
        <linearGradient id="led-base" x2="0" y2="1">
          <stop stopColor="#f6f3e8" />
          <stop offset="1" stopColor="#cfc9b8" />
        </linearGradient>
        {/* はんだの斜面: 光の当たる側（左・上）と陰になる側（右・下） */}
        <linearGradient id="sol-lit">
          <stop stopColor="#b4b6b3" />
          <stop offset=".25" stopColor="#f0f1ee" />
          <stop offset=".45" stopColor="#c4c6c2" />
        </linearGradient>
        <linearGradient id="sol-dim">
          <stop offset=".6" stopColor="#7a7d7b" />
          <stop offset=".88" stopColor="#b9bbb8" />
          <stop offset="1" stopColor="#8f928f" />
        </linearGradient>
        {/* U1 の足先のはんだ（裾）と、足（肩 → 下り坂 → 足先 → 先端） */}
        <linearGradient id="toe-lit" gradientUnits="userSpaceOnUse" x2="45.3">
          <stop offset=".3" stopColor="#7d807d" />
          <stop offset=".78" stopColor="#eeefec" />
          <stop offset="1" stopColor="#b4b6b3" />
        </linearGradient>
        <linearGradient id="toe-dim" gradientUnits="userSpaceOnUse" x2="45.3">
          <stop offset=".7" stopColor="#737673" />
          <stop offset=".92" stopColor="#d5d6d3" />
          <stop offset="1" stopColor="#959895" />
        </linearGradient>
        <linearGradient id="lg-lit" gradientUnits="userSpaceOnUse" x2="32">
          <stop offset=".24" stopColor="#cfd0cd" />
          <stop offset=".3" stopColor="#f5f5f3" />
          <stop offset=".46" stopColor="#e4e5e2" />
          <stop offset=".51" stopColor="#8f928f" />
          <stop offset=".58" stopColor="#bcbebb" />
          <stop offset="1" stopColor="#c5c7c4" />
        </linearGradient>
        <linearGradient id="lg-dim" gradientUnits="userSpaceOnUse" x2="32">
          <stop offset=".24" stopColor="#d3d4d1" />
          <stop offset=".29" stopColor="#6f7270" />
          <stop offset=".46" stopColor="#7c7f7e" />
          <stop offset=".52" stopColor="#cfd0cd" />
          <stop offset="1" stopColor="#b0b2af" />
        </linearGradient>
        {/* 部品の絵（横向き）。はんだ → 電極 → 本体 */}
        <g id="c0805">
          <rect x="32.6" y="-17.1" width="17.6" height="39.5" fill="url(#sh-r)" />
          <rect x="-27.3" y="22.4" width="59.9" height="17.6" fill="url(#sh-b)" />
          <rect x="32.6" y="22.4" width="17.6" height="17.6" fill="url(#sh-c)" />
          <rect x="-46.1" y="-22.9" width="28.5" height="45.8" rx="4.2" fill="url(#sol-lit)" />
          <rect x="17.6" y="-22.9" width="28.5" height="45.8" rx="4.2" fill="url(#sol-dim)" />
          <path d="M-32 -22.2h14.4v2.9h-14.4zM17.6 -22.2h14.4v2.9h-14.4z" fill="#dfe0dc" />
          <path d="M-32 19.4h14.4v2.9h-14.4zM17.6 19.4h14.4v2.9h-14.4z" fill="#7f827f" />
          <rect x="-32" y="-20" width="64" height="40" rx="1.9" fill="url(#tin)" />
          <rect x="-17.6" y="-20" width="35.2" height="40" fill="url(#ceramic)" />
          <rect x="-17.6" y="-20" width="1.3" height="40" fill="#000" fillOpacity=".14" />
        </g>
        <g id="c0402">
          <rect x="16.6" y="-6.3" width="10.2" height="15.7" fill="url(#sh-r)" />
          <rect x="-13.5" y="9.4" width="30.1" height="10.2" fill="url(#sh-b)" />
          <rect x="16.6" y="9.4" width="10.2" height="10.2" fill="url(#sh-c)" />
          <rect x="-24" y="-9.6" width="15.7" height="19.2" rx="4.2" fill="url(#sol-lit)" />
          <rect x="8.3" y="-9.6" width="15.7" height="19.2" rx="4.2" fill="url(#sol-dim)" />
          <path d="M-16 -9h7.7v1.6h-7.7zM8.3 -9h7.7v1.6h-7.7z" fill="#dfe0dc" />
          <path d="M-16 7.4h7.7v1.6h-7.7zM8.3 7.4h7.7v1.6h-7.7z" fill="#7f827f" />
          <rect x="-16" y="-8" width="32" height="16" rx="1.9" fill="url(#tin)" />
          <rect x="-8.3" y="-8" width="16.6" height="16" fill="url(#ceramic)" />
          <rect x="-8.3" y="-8" width="1.3" height="16" fill="#000" fillOpacity=".14" />
        </g>
        <g id="r0603">
          <rect x="26.2" y="-11.9" width="9" height="26.5" fill="url(#sh-r)" />
          <rect x="-23.5" y="14.6" width="49.7" height="9" fill="url(#sh-b)" />
          <rect x="26.2" y="14.6" width="9" height="9" fill="url(#sh-c)" />
          <rect x="-38.9" y="-14.9" width="22.2" height="29.8" rx="4.2" fill="url(#sol-lit)" />
          <rect x="16.6" y="-14.9" width="22.2" height="29.8" rx="4.2" fill="url(#sol-dim)" />
          <path d="M-25.6 -14.2h9v2.1h-9zM16.6 -14.2h9v2.1h-9z" fill="#dfe0dc" />
          <path d="M-25.6 12.2h9v2.1h-9zM16.6 12.2h9v2.1h-9z" fill="#7f827f" />
          <rect x="-25.6" y="-12.8" width="51.2" height="25.6" rx="1.9" fill="url(#tin)" />
          <rect x="-16.6" y="-12.8" width="33.3" height="25.6" fill="#dedcd4" />
          <rect x="-17.6" y="-11" width="35.2" height="22.1" rx="0.6" fill="url(#glass)" />
        </g>
        <g id="d0805">
          <rect x="32.6" y="-17.6" width="13.4" height="39.2" fill="url(#sh-r)" />
          <rect x="-28.6" y="21.6" width="61.2" height="13.4" fill="url(#sh-b)" />
          <rect x="32.6" y="21.6" width="13.4" height="13.4" fill="url(#sh-c)" />
          <rect x="-45.3" y="-22.1" width="24.2" height="44.2" rx="4.2" fill="url(#sol-lit)" />
          <rect x="21.1" y="-22.1" width="24.2" height="44.2" rx="4.2" fill="url(#sol-dim)" />
          <path d="M-32 -21.4h10.9v2.1h-10.9zM21.1 -21.4h10.9v2.1h-10.9z" fill="#dfe0dc" />
          <path d="M-32 19.4h10.9v2.1h-10.9zM21.1 19.4h10.9v2.1h-10.9z" fill="#7f827f" />
          <rect x="-32" y="-20" width="64" height="40" rx="1.9" fill="url(#tin)" />
          <rect x="-21.1" y="-20" width="42.2" height="40" fill="url(#led-base)" />
        </g>
        <g id="cu-gaps" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {gaps.map(([w, d]) => <path key={w} strokeWidth={w} d={d} />)}
          <g strokeWidth="12.8">
            <path d={pads} />
            <path strokeWidth="0" d={rowGaps} />
            <path d={roundPads} />
          </g>
          <path strokeWidth="27.2" d={viaGaps} />
        </g>
        <clipPath id="i2c"><path d="M876 450.4H920.8V523.2H876z" /></clipPath>
      </defs>

      {/* ＝＝ 基板: 厚み（切り口）→ レジストの面 ＝＝ */}
      <g className="slab">
        <path className="side" d={boardShape} transform="translate(2.2 2.2)" />
        <path className="face" d={boardShape} />
      </g>

      {/* ＝＝ F.Cu（表の銅）: GND のベタ → すき間 → 配線。どれもレジストの下。銅の段差は、右下の縁の細い光だけで出す ＝＝ */}
      <g className="layer-fcu">
        <g className="gnd">
          <path className="pour" d={pour} data-net="GND" />
          <use className="gap gap--lit" href="#cu-gaps" x=".9" y="1" />
          <use className="gap" href="#cu-gaps" />
          <path className="spoke" strokeWidth="8" d={spokes} />
          <path className="tented" d={tented} />
          <path className="tented tented--hole" d={tented} />
        </g>
        {traces.map(([cls, w, d]) => <path key={cls + w} className={`trace ${cls}`} strokeWidth={w} d={d} />)}
        <path className="tear" d={teardrops} />
      </g>

      {/* ＝＝ B.Cu（裏の銅）: 基板の向こうに薄く透ける。部品・パッド・シルクより下 ＝＝ */}
      <g className="layer-bcu"><path className="bcu" d={backTraces} /></g>

      {/* ＝＝ 起動の順に光る線: 電源 → リセット解除 → 水晶 → 出力 → I2C ＝＝ */}
      <g className="layer-fcu">
        <path className="live live--power" d={live.power} />
        <path className="live live--reset" d={live.reset} />
        <path className="live live--out2" d={live.out2} />
        <g className="live-loop" data-pause-offscreen="true">
          <path className="live live--xin" d={live.xin} />
          <path className="live live--xout" d={live.xout} />
          <path className="live live--out1" d={live.out1} />
        </g>
        {/* I2C: 光っている所が High。下へ流れるので、下にある方が先に出た信号（スタート → 0x3C + W の 8 ビット → ACK → ストップ） */}
        <g clipPath="url(#i2c)" data-pause-offscreen="true">
          <g className="i2c">
            <path strokeDasharray="10 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 15 0" d="M885.6 330.4V523.2" />
            <path strokeDasharray="5 48 40 17 10 0" d="M911.2 330.4V523.2" />
          </g>
        </g>
      </g>
      <path className="gloss" fill="url(#gloss)" d={boardShape} />

      {/* ＝＝ F.SilkS（シルク） ＝＝ */}
      <g className="layer-silks">
        <path className="silk" d={outlines} />
        <path className="silk-ink" d={pin1Mark} />
        <g className="silk-ink silk-text" fontFamily={MONO} textAnchor="middle" fontSize="18.4">
          {refs.map(([t, x, y]) => <text key={t} x={x} y={y}>{t}</text>)}
          <g fontSize="16.7">{pinRefs.map(([t, x, y]) => <text key={t} x={x} y={y}>{t}</text>)}</g>
        </g>
      </g>

      {/* ＝＝ 金めっき: パッド・ビア・テストポイント・穴。ビアと穴は表と裏の両方にある（.thru） ＝＝ */}
      <g className="layer-fcu">
        <g className="pad" fill="#cfb273">
          <path d={pads} />
          <path className="via thru" d={vias} />
          <path className="via via--hole thru" d={vias} />
          <path className="thru" fill="url(#gold)" d={roundPads} />
          {holes.map(([cx, cy, r]) => (
            <g key={cx} className="thru">
              <circle className="hole-back" cx={cx} cy={cy} r={r} />
              <circle cx={cx} cy={cy} r={r} fill="url(#hole-dim)" stroke="url(#hole-lit)" strokeWidth="2" />
            </g>
          ))}
        </g>
      </g>

      {/* ＝＝ LED の光が基板に広がる分（部品の下） ＝＝ */}
      {leds.map(({ x, y }, i) => (
        <g key={y} className={i === 0 ? "blink" : undefined} data-pause-offscreen={i === 0 ? "true" : undefined}>
          <circle className="led-glow" cx={x} cy={y} r="60.8" fill="url(#led-glow-grad)" />
        </g>
      ))}

      {/* ＝＝ 抵抗・コンデンサ・LED の台・水晶（それぞれ、影 → はんだ → 電極 → 本体） ＝＝ */}
      <g>
        {chips.map(([kind, at]) => <use key={at} href={`#${kind}`} transform={at} />)}
        <g fontFamily={MONO} textAnchor="middle" dominantBaseline="central" fontSize="11.5" fill="#D3D2CA">
          {prints.map(([t, x, y, a]) => <text key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a})`}>{t}</text>)}
          <g fill="#777873" transform="translate(690.1 318.3) rotate(-0.3)">
            <rect x="51.8" y="-25.2" width="15.4" height="65.8" fill="url(#sh-r)" />
            <rect x="-36.4" y="40.6" width="88.2" height="15.4" fill="url(#sh-b)" />
            <rect x="51.8" y="40.6" width="15.4" height="15.4" fill="url(#sh-c)" />
            <rect x="51.8" y="-40.6" width="15.4" height="15.4" fill="url(#sh-t)" />
            <rect x="-51.8" y="40.6" width="15.4" height="15.4" fill="url(#sh-l)" />
            <rect x="-57.3" y="8.3" width="44.2" height="37.8" rx="4.2" fill="url(#sol-lit)" />
            <rect x="13.1" y="8.3" width="44.2" height="37.8" rx="4.2" fill="url(#sol-dim)" />
            <rect x="13.1" y="-46.1" width="44.2" height="37.8" rx="4.2" fill="url(#sol-dim)" />
            <rect x="-57.3" y="-46.1" width="44.2" height="37.8" rx="4.2" fill="url(#sol-lit)" />
            <rect x="-51.2" y="-40" width="102.4" height="80" rx="3.8" fill="#4f4a42" />
            <rect x="-51.2" y="-40" width="102.4" height="1.6" fill="#77716a" />
            <rect x="-47" y="-35.8" width="94.1" height="71.7" rx="7.7" fill="#cdbb86" />
            <rect x="-44.2" y="-33" width="88.3" height="65.9" rx="8" fill="url(#can)" stroke="#85867f" strokeWidth=".7" />
            <text y="-6.4" fontSize="13.4">8.000</text>
            <text y="9.6" fontSize="9.6">T611</text>
          </g>
        </g>
      </g>

      {/* ＝＝ LED のレンズ: 透明な樹脂の奥にチップと金の線。閉じた線の側（下）がカソード。D1 は点滅、D2 は点いたまま ＝＝ */}
      {leds.map(({ x, y, a }, i) => (
        <g key={y} transform={`translate(${x} ${y}) rotate(${a})`}>
          <g>
            <rect x="-16" y="-17.9" width="32" height="35.8" rx="6.4" fill="url(#lens)" />
            <path d="M-3.5-3.5h7v7h-7z" fill="#8f7f55" />
            <path d="M0 0q3.8 5.1 1.3 12.8" fill="none" stroke="#b99a4e" />
          </g>
          <g className={i === 0 ? "blink" : undefined} data-pause-offscreen={i === 0 ? "true" : undefined}>
            <ellipse className="led" rx="23" ry="27.5" fill="url(#led-lit)" />
          </g>
          {/* レンズのつや */}
          <ellipse cx="-6.4" cy="-9.6" rx="5.4" ry="3.2" fill="#fff" fillOpacity=".4" />
        </g>
      ))}

      {/* ＝＝ U1: はんだ → 足 → 影 → 本体 → 刻印 ＝＝ */}
      <g className="chip">
        <rect x="1036" y="211.2" width="30.4" height="193.6" fill="url(#sh-r)" />
        <rect x="842.4" y="404.8" width="193.6" height="30.4" fill="url(#sh-b)" />
        <rect x="1036" y="404.8" width="30.4" height="30.4" fill="url(#sh-c)" />
        <rect x="1036" y="180.8" width="30.4" height="30.4" fill="url(#sh-t)" />
        <rect x="812" y="404.8" width="30.4" height="30.4" fill="url(#sh-l)" />
        {leadRows.map(([kind, at]) => (
          <g key={at} transform={at}>
            <path d={toes} fill={`url(#toe-${kind})`} />
            <path d={leads} fill={`url(#lg-${kind})`} />
          </g>
        ))}
        {/* 足の肩に落ちる短い影 */}
        <rect x="1036" y="191" width="10.2" height="213.8" fill="url(#sh-r)" />
        <rect x="822.2" y="404.8" width="213.8" height="10.2" fill="url(#sh-b)" />
        <rect x="1036" y="404.8" width="10.2" height="10.2" fill="url(#sh-c)" />
        <rect x="1036" y="180.8" width="10.2" height="10.2" fill="url(#sh-t)" />
        <rect x="812" y="404.8" width="10.2" height="10.2" fill="url(#sh-l)" />
        <path fill="#141515" d={bevelDim} />
        <path fill="#525453" d={bevelLit} />
        <path fill="url(#ic-body)" d={bodyFace} />
        <path fill="url(#ic-sheen)" d={bodyFace} />
        <circle cx="839.2" cy="208" r="11.5" fill="url(#dimple)" />
        <circle cx="839.2" cy="208" r="9.6" fill="#232424" />
        <g fontFamily={MONO} textAnchor="middle" dominantBaseline="central" fontSize="19.4" letterSpacing=".3" fill="#8f918c">
          <text x="924" y="277.1" fontFamily="var(--font-chakra), 'Chakra Petch', sans-serif" fontWeight="700" fontSize="32" fill="#a3a49f">UMZW-29</text>
          {/* 日付コード（26 年 11 週）とロット番号 */}
          <text x="924" y="310.7">2611 L29A7</text>
        </g>
      </g>

      {/* ＝＝ プローブの当たり判定（透明。F.Cu を消したときは判定も消える） ＝＝ */}
      <g className="net-hit layer-fcu">
        {netHits.map(([net, d]) => <path key={net} d={d} data-net={net} />)}
        {padHits.map(([net, d]) => <path key={net} className="area" d={d} data-net={net} />)}
        {pinNames.map((name, i) => {
          const { x, y, width, height } = pinRect(i);
          return <rect key={i} x={round1(x)} y={round1(y)} width={width} height={height} data-net={name === "VCC" ? "+3V3" : /^P[AB]\d$/.test(name) ? "NC" : name} data-label={`U1-${i + 1} ${name}`} />;
        })}
      </g>
    </svg>
  );
}
