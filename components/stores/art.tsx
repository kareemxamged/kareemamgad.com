// Five products for the example shops. Drawn once here, shown many times with <use>.
export type Goods = "gone" | "slow" | "jump" | "sold" | "deal";

export function Shelf() {
  const G = ({ id, s, v }: { id: string; s: [number, string][]; v?: boolean }) => <linearGradient id={id} x1="0" x2={v ? "0" : "1"} y2={v ? "1" : "0"}>{s.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>;
  return (
    <svg className="s-shelf" aria-hidden="true" width="0" height="0">
      <defs>
        <G id="sg-oud" s={[[0, "#5f2b0c"], [0.2, "#cf7d31"], [0.55, "#a5531a"], [1, "#4b2006"]]} /><G id="sg-cap" s={[[0, "#15110e"], [0.25, "#6a5c50"], [0.42, "#2a211b"], [1, "#0d0a08"]]} /><G id="sg-gold" s={[[0, "#8d6428"], [0.3, "#f3d490"], [0.55, "#c3923f"], [1, "#7c5419"]]} />
        <G id="sg-bag" s={[[0, "#0f2b2a"], [0.24, "#2c5f58"], [0.6, "#1c4742"], [1, "#0b2221"]]} /><G id="sg-hide" s={[[0, "#4a2413"], [0.35, "#96532c"], [0.7, "#74391b"], [1, "#3b1b0d"]]} />
        <G id="sg-cloth" s={[[0, "#0d1020"], [0.3, "#353b5c"], [0.52, "#171b30"], [0.75, "#2c3150"], [1, "#0a0c18"]]} /><G id="sg-honey" v s={[[0, "#f6b93b"], [0.55, "#dd8413"], [1, "#a4550a"]]} /><G id="sg-lid" s={[[0, "#c9b48e"], [0.3, "#f7ecd5"], [1, "#a68f66"]]} />
        <radialGradient id="sg-dial" cx=".38" cy=".3" r=".9"><stop offset="0" stopColor="#fffdf7" /><stop offset="1" stopColor="#d9d2c2" /></radialGradient>
      </defs>
      <symbol id="p-gone" viewBox="0 0 200 200">
        <ellipse cx="100" cy="187" rx="58" ry="6" opacity=".2" /><rect x="77" y="16" width="46" height="42" rx="5" fill="url(#sg-cap)" /><rect x="84" y="58" width="32" height="10" fill="url(#sg-gold)" />
        <rect x="44" y="68" width="112" height="118" rx="14" fill="#fff" opacity=".62" /><rect x="53" y="86" width="94" height="91" rx="7" fill="url(#sg-oud)" /><path d="M52 78c0-3 2-5 5-5h7v108h-7c-3 0-5-2-5-5z" fill="#fff" opacity=".5" />
        <rect x="71" y="110" width="58" height="46" rx="2" fill="#f7eedd" /><path d="M84 126h32M90 139h20" stroke="#5b3216" strokeWidth="3.4" strokeLinecap="round" />
      </symbol>
      <symbol id="p-slow" viewBox="0 0 200 200">
        <ellipse cx="100" cy="188" rx="56" ry="6" opacity=".2" /><path d="M52 40l6-20h84l6 20 6 134c0 8-5 13-13 13H59c-8 0-13-5-13-13z" fill="url(#sg-bag)" /><path d="M58 20h84l4 14H54z" fill="#0a1f1e" /><path d="M54 34h92" stroke="#fff" strokeOpacity=".22" strokeWidth="2" />
        <circle cx="100" cy="48" r="3.6" fill="#0a1f1e" /><rect x="66" y="74" width="68" height="78" rx="3" fill="#f3e6cf" /><ellipse cx="100" cy="103" rx="13" ry="18" fill="#5a2f17" transform="rotate(28 100 103)" /><path d="M93 89c10 8 2 18 13 28" stroke="#f3e6cf" strokeWidth="2.6" fill="none" /><path d="M80 134h40M88 142h24" stroke="#5a2f17" strokeWidth="2.6" strokeLinecap="round" />
      </symbol>
      <symbol id="p-jump" viewBox="0 0 200 200">
        <path d="M76 4h48l-4 54H80zM80 142h40l4 54H76z" fill="url(#sg-hide)" /><path d="M84 6l3 50M116 6l-3 50M87 144l-3 50M113 144l3 50" stroke="#e9c9a6" strokeOpacity=".55" strokeWidth="1.4" strokeDasharray="4 3.4" />
        <circle cx="100" cy="100" r="52" fill="url(#sg-gold)" /><circle cx="100" cy="100" r="44" fill="url(#sg-dial)" /><rect x="151" y="93" width="9" height="14" rx="3" fill="url(#sg-gold)" />
        <g stroke="#3a3127" strokeWidth="3" strokeLinecap="round">{[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => <path key={a} d={a % 90 ? "M100 61v3" : "M100 60v8"} transform={`rotate(${a} 100 100)`} />)}<path d="M100 100L79 82M100 100l23-17" strokeWidth="4" /></g><circle cx="100" cy="100" r="4.4" fill="#3a3127" />
      </symbol>
      <symbol id="p-sold" viewBox="0 0 200 200">
        <ellipse cx="100" cy="190" rx="66" ry="5" opacity=".18" /><path d="M100 20c-7 0-7-10 0-10s8 8 0 12v8" fill="none" stroke="#8a6d3e" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M100 28c10 0 20 6 34 12l36 76-24 10-12-26c4 34 12 62 20 88H46c8-26 16-54 20-88l-12 26-24-10 36-76c14-6 24-12 34-12z" fill="url(#sg-cloth)" />
        <path d="M100 30v158" stroke="url(#sg-gold)" strokeWidth="5" /><path d="M91 32c-2 50-4 110-10 156M109 32c2 50 4 110 10 156" stroke="#c9a058" strokeWidth="1.5" strokeDasharray="1.500 5" strokeLinecap="round" fill="none" /><path d="M30 116l24 10M170 116l-24 10" stroke="#c9a058" strokeWidth="5" />
      </symbol>
      <symbol id="p-deal" viewBox="0 0 200 200">
        <ellipse cx="100" cy="188" rx="56" ry="6" opacity=".2" /><path d="M52 62h96c9 8 12 16 12 28v78c0 12-8 19-20 19H60c-12 0-20-7-20-19V90c0-12 3-20 12-28z" fill="url(#sg-honey)" /><path d="M52 62h96c5 4 8 8 10 13H42c2-5 5-9 10-13z" fill="#fff" opacity=".38" />
        <rect x="46" y="26" width="108" height="34" rx="7" fill="url(#sg-lid)" /><path d="M46 44h108" stroke="#8d774f" strokeOpacity=".5" strokeWidth="2" /><path d="M50 92v72" stroke="#fff" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" />
        <path d="M100 92l33 19v38l-33 19-33-19v-38z" fill="#fff6df" /><path d="M100 105l12 7v14l-12 7-12-7v-14zM82 145h36" fill="none" stroke="#a4550a" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" />
      </symbol>
    </svg>
  );
}

export const Item = ({ id }: { id: Goods }) => <svg className="s-item" viewBox="0 0 200 200" aria-hidden="true"><use href={`#p-${id}`} /></svg>;
