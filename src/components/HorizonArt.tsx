/**
 * 「HORIZONとは」の図。夜明けの海と水平線（見本は design/HORIZONの図.png）。
 * 岸に立つ人からは、水平線の向こうが見えない。その向こう側を知っているのが留学アドバイザー。
 * ラベルは図に直接書き込み、文字が小さくなりすぎるスマホ幅では図の下に並べる。
 */

const SUN = { x: 525, y: 333, r: 52 };

/** 水面に映る光の帯（y・幅・濃さ）。手前ほど間隔が広く、淡くなる */
const GLINTS = [
  [337, 108, 0.95], [341, 150, 0.8], [345, 96, 0.9], [349, 176, 0.6], [353, 120, 0.85],
  [358, 84, 0.9], [363, 164, 0.55], [368, 110, 0.8], [374, 70, 0.85], [380, 142, 0.5],
  [387, 92, 0.7], [394, 60, 0.75], [402, 124, 0.4], [411, 80, 0.55], [421, 48, 0.6],
  [432, 104, 0.32], [444, 66, 0.42], [457, 40, 0.45], [471, 88, 0.24], [487, 54, 0.3],
  [504, 34, 0.3], [522, 70, 0.16],
] as const;

/** 海全体に走る、ごく淡い波の線 */
const RIPPLES = [
  [352, 40, 250], [366, 300, 420], [372, 610, 700], [391, 220, 380], [398, 600, 716],
  [419, 330, 440], [428, 560, 700], [452, 420, 520], [463, 590, 716], [494, 470, 600], [515, 600, 716],
] as const;

const LABELS = [
  { key: "shore", text: "岸 ＝ 留学を考える人" },
  { key: "line", text: "水平線（horizon）" },
  { key: "sun", text: "向こう側を知る人 ＝ 留学アドバイザー" },
];

export default function HorizonArt() {
  return (
    <figure data-reveal="">
      <svg
        viewBox="0 0 720 540"
        className="h-auto w-full rounded-[18px] shadow-[0_18px_50px_rgba(10,42,94,0.28)] sm:rounded-[24px]"
        role="img"
        aria-label="夜明けの海の図。岸に立つ留学を考える人からは、水平線の向こうが見えない。水平線の向こうから昇る光が、向こう側を知る人である留学アドバイザーを表している。"
      >
        <defs>
          <linearGradient id="hz-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#08276b" />
            <stop offset="0.3" stopColor="#0e4fa8" />
            <stop offset="0.62" stopColor="#2a86d6" />
            <stop offset="0.86" stopColor="#7fb6e2" />
            <stop offset="0.96" stopColor="#d9dccb" />
            <stop offset="1" stopColor="#f7e6bd" />
          </linearGradient>
          <linearGradient id="hz-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3f8fd8" />
            <stop offset="0.18" stopColor="#1f67c0" />
            <stop offset="0.6" stopColor="#0f48a2" />
            <stop offset="1" stopColor="#0a3484" />
          </linearGradient>
          <radialGradient id="hz-glow" cx={SUN.x} cy={SUN.y} r="250" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff3cf" stopOpacity="0.85" />
            <stop offset="0.28" stopColor="#ffe9b8" stopOpacity="0.32" />
            <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hz-sun" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#fde7b0" />
          </linearGradient>
          <linearGradient id="hz-glint" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff4d6" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hz-shore" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d2456" />
            <stop offset="1" stopColor="#081a42" />
          </linearGradient>
          <clipPath id="hz-above">
            <rect width="720" height={SUN.y} />
          </clipPath>
        </defs>

        {/* 空 */}
        <rect width="720" height={SUN.y} fill="url(#hz-sky)" />
        <rect width="720" height={SUN.y} fill="url(#hz-glow)" />
        {/* 光の輪 */}
        <g clipPath="url(#hz-above)" fill="none" stroke="#fff" strokeWidth="0.7">
          {[82, 112, 144, 178, 214, 252, 292, 334].map((r, i) => (
            <circle key={r} cx={SUN.x} cy={SUN.y} r={r} opacity={0.3 - i * 0.03} />
          ))}
        </g>
        {/* 太陽 */}
        <g clipPath="url(#hz-above)">
          <circle className="hz-sun" cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#hz-sun)" />
        </g>

        {/* 海 */}
        <rect y={SUN.y} width="720" height={540 - SUN.y} fill="url(#hz-sea)" />
        <g stroke="#bfe0ff" strokeWidth="0.8" strokeLinecap="round" opacity="0.28">
          {RIPPLES.map(([y, x1, x2]) => (
            <path key={`${y}-${x1}`} d={`M${x1} ${y}H${x2}`} />
          ))}
        </g>
        {/* 水面に映る光 */}
        <g>
          {GLINTS.map(([y, w, o], i) => (
            <rect
              key={y}
              className="hz-glint"
              style={{ animationDelay: `${(i % 7) * -0.9}s` }}
              x={SUN.x - w / 2}
              y={y}
              width={w}
              height={i < 10 ? 1.4 : 1.8}
              rx="1"
              fill="url(#hz-glint)"
              opacity={o}
            />
          ))}
        </g>
        {/* 水平線 */}
        <path d={`M0 ${SUN.y}H720`} stroke="#fff6dc" strokeWidth="1.2" opacity="0.9" />

        {/* 紙飛行機と、その軌跡 */}
        <path d="M488 298C452 262 388 232 316 211" fill="none" stroke="#fff" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.9" />
        <g className="hz-plane">
          <path d="M285 197l30 5-17 4-13-9Z" fill="#fff" />
          <path d="M298 206l17-4-12 11-5-7Z" fill="#dcebfb" />
        </g>

        {/* 岸 */}
        <path d="M0 402C92 408 190 422 282 452 380 484 470 516 548 540H0Z" fill="url(#hz-shore)" />
        {/* 岸に立つ人（リュックを背負った後ろ姿） */}
        <g fill="#0b1f4d">
          <ellipse cx="84" cy="411" rx="6" ry="2.200" />
          <ellipse cx="95" cy="412" rx="6" ry="2.200" />
          <path d="M79.500 362h9.500l-1.200 49h-6.300l-2-49ZM89.500 362h9l.500 50h-6.300l-3.200-50Z" />
          <path d="M79 336c0-7 4.500-11 10.500-11s10.500 4 11.500 11l2.500 30-3.800 1-1.200-14v13H79.500l-.5-30Z" />
          <rect x="85.500" y="319" width="7" height="8" rx="2" />
          <circle cx="89.500" cy="313" r="7.600" />
          <path d="M81.800 312c.2-5.600 3.500-8.400 8-8.400 4.300 0 7.300 2.600 7.700 7.200-2.500-1.800-5-2.600-7.800-2.300-3.200.300-5.700 1.500-7.900 3.500Z" />
        </g>
        <rect x="70" y="330" width="14.500" height="31" rx="5.500" fill="#1d3a78" />
        <path d="M72.500 342h9.500" stroke="#0b1f4d" strokeWidth="1.2" />

        {/* 引き出し線と丸印 */}
        <g className="hidden sm:block" fill="none" stroke="#fff" strokeWidth="0.9">
          <path d="M94 419l32 53h140" />
          <path d="M178 294h117l28 39" />
          <path d="M703 258H583l-31 42" />
        </g>
        <g fill="#0f48a2" stroke="#fff" strokeWidth="1.3">
          <circle cx="94" cy="419" r="3.300" fill="#0d2456" />
          <circle cx="323" cy="333" r="3.300" />
          <circle cx="552" cy="300" r="3.300" fill="#fbe9b9" />
        </g>
        {/* ラベル（スマホ幅では図の下に出す） */}
        <g className="hidden fill-white font-serif sm:block" fontSize="14.500" letterSpacing="1.6">
          <text x="136" y="465">岸 ＝ 留学を考える人</text>
          <text x="179" y="287">水平線（horizon）</text>
          <text x="703" y="233" textAnchor="end">
            向こう側を知る人
          </text>
          <text x="703" y="251" textAnchor="end">
            ＝ 留学アドバイザー
          </text>
        </g>
      </svg>
      <figcaption className="mt-4 space-y-1.5 sm:hidden">
        {LABELS.map((l) => (
          <p key={l.key} className="flex items-center gap-2.5 font-serif text-[13px] tracking-[0.08em] text-ink">
            <span
              className={`h-2 w-2 shrink-0 rounded-full border border-ocean ${
                l.key === "sun" ? "bg-[#fbe9b9]" : l.key === "shore" ? "bg-ocean-deep" : "bg-accent"
              }`}
            />
            {l.text}
          </p>
        ))}
      </figcaption>
    </figure>
  );
}
