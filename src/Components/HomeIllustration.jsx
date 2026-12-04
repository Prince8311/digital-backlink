// Original flat vector scenes: decorative, lightweight, and sharp at every size.
const Person = ({ x = 0, y = 0, color = '#7161ef', flip = false }) => (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
        <path d="M-9 17 -12 57 -19 91 -10 93 1 62 8 92 17 92 12 48 10 18Z" fill="#24263e" />
        <path d="m-10 91-6 6h13l1-5m11 0 1 5h14l-8-6" fill="#24263e" />
        <path d="M-10 13Q0 7 10 14L15 44Q1 50-13 43Z" fill={color} />
        <path d="m9 17 12 19 20-7 3 5-26 11L4 25" fill="#efa5b0" />
        <path d="M-9 18-16 46l10 13 4-4-6-12 8-23" fill="#efa5b0" />
        <path d="M-3 4h7v11h-7z" fill="#efa5b0" />
        <ellipse cy="-4" rx="9" ry="12" fill="#efa5b0" />
        <path d="M-9 0q-8-20 6-20 17-4 15 12L3-6 0-11-5-8-5 2Z" fill="#24263e" />
    </g>
);

const Browser = ({ children }) => <g><rect x="59" y="24" width="146" height="100" rx="5" fill="#fff" stroke="#34364e" strokeWidth="2" /><path d="M59 39h146" stroke="#34364e" /><g fill="#8c8da6"><circle cx="67" cy="32" r="2" /><circle cx="74" cy="32" r="2" /><circle cx="81" cy="32" r="2" /></g>{children}</g>;

const scenes = {
    performance: <><Browser><path d="M78 107V89h19v18m12 0V76h19v31m12 0V58h19v49" fill="#7161ef" /><path d="m77 75 34-15 27 5 42-17" fill="none" stroke="#19b8d1" strokeWidth="3" /><circle cx="180" cy="48" r="4" fill="#19b8d1" /></Browser><Person x={203} y={70} flip /><path d="M85 146h65m-32-22v22" stroke="#a5aec4" strokeWidth="4" /></>,
    research: <><Browser><rect x="77" y="51" width="106" height="13" rx="6" fill="#eeecff" /><path d="M80 79h69m-69 11h91m-91 11h55" stroke="#b8bfd0" strokeWidth="4" /><circle cx="156" cy="89" r="24" fill="#e4faff" fillOpacity=".8" stroke="#7161ef" strokeWidth="6" /><path d="m174 107 22 22" stroke="#7161ef" strokeWidth="9" strokeLinecap="round" /></Browser><Person x={39} y={73} /></>,
    growth: <><path d="M131 137V50" stroke="#474568" strokeWidth="3" /><path d="M131 96Q76 94 74 42q56 0 57 54" fill="#aaa1ff" /><path d="M132 76q-4-58 56-62 2 51-56 62" fill="#7161ef" /><path d="M132 119q8-44 49-38-5 38-49 38" fill="#21bdd0" /><path d="m103 126 8 39q19 10 40 0l8-39Z" fill="#292940" /><Person x={61} y={77} color="#dce2ec" /><path d="m92 110 13-5 11 9-16 5Z" fill="#7161ef" /></>,
    quality: <><rect x="98" y="61" width="91" height="96" rx="6" fill="#e2e7f1" /><path d="M98 91h91m-91 32h91" stroke="#fff" strokeWidth="3" /><path d="M110 77h28m-28 31h28m-28 31h28" stroke="#7161ef" strokeWidth="4" /><g fill="#19b8d1"><circle cx="173" cy="77" r="3" /><circle cx="173" cy="108" r="3" /><circle cx="173" cy="139" r="3" /></g><path d="m183 15 28 12v24q0 23-28 37-28-14-28-37V27Z" fill="#7161ef" stroke="#39395a" strokeWidth="2" /><path d="m171 49 9 9 16-21" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><Person x={60} y={74} color="#dce2ec" /></>,
    teamwork: <><Browser><path d="M80 57h47m-47 12h72m-72 12h34" stroke="#7161ef" strokeWidth="4" /><path d="m155 98 13-17 14 9 13-24" fill="none" stroke="#19b8d1" strokeWidth="3" /></Browser><path d="M84 142h95m-48-17v17" stroke="#929bb2" strokeWidth="5" /><Person x={39} y={71} color="#dce2ec" /><Person x={222} y={71} flip /></>,
    planning: <><g transform="rotate(-8 120 90)"><rect x="72" y="23" width="103" height="133" rx="5" fill="#fff" stroke="#34364e" strokeWidth="2" /><rect x="99" y="17" width="49" height="13" rx="4" fill="#7161ef" />{[51, 81, 111].map(y => <g key={y}><rect x="85" y={y} width="17" height="17" rx="3" fill="#eeecff" /><path d={`m89 ${y + 8} 4 4 6-8`} fill="none" stroke="#7161ef" strokeWidth="2" /><path d={`M112 ${y + 5}h44m-44 8h31`} stroke="#b1b8ca" strokeWidth="3" /></g>)}</g><Person x={199} y={76} flip color="#19b8d1" /></>,
    mail: <><path d="M116 88h13v77h-13z" fill="#292940" /><path d="M64 94V62q0-29 30-29h66q28 0 28 29v32Z" fill="#f5f5fc" stroke="#34364e" strokeWidth="3" /><path d="M158 34q-25 3-25 29v31h55" fill="none" stroke="#34364e" strokeWidth="3" /><path d="M83 63V18h27v14H85" fill="#7161ef" stroke="#7161ef" strokeWidth="3" /><g transform="rotate(12 169 92)"><rect x="144" y="76" width="53" height="34" rx="3" fill="#7161ef" /><path d="m146 78 25 18 24-18" fill="none" stroke="#fff" strokeWidth="2" /></g><path d="m207 26 25 8-27 16 5-13-12-5Z" fill="#19b8d1" /><Person x={39} y={77} /></>,
    connections: <><path d="M65 55h110v70H65Z" fill="none" stroke="#b4bbd0" strokeWidth="2" strokeDasharray="5 5" /><g fill="#eeecff"><circle cx="65" cy="55" r="26" /><circle cx="175" cy="55" r="26" /><circle cx="120" cy="125" r="29" /></g><g fill="#7161ef"><path d="M47 67q18-27 36 0m74 0q18-27 36 0M99 139q21-30 42 0" /></g><g fill="#efa5b0"><circle cx="65" cy="48" r="9" /><circle cx="175" cy="48" r="9" /><circle cx="120" cy="117" r="10" /></g><g fill="#292940"><path d="M56 48q-4-19 10-15 13 0 8 15l-8-5-10 5m110 0q-4-19 10-15 13 0 8 15l-8-5-10 5m-55 69q-4-20 11-16 13 0 8 16l-8-6-11 6" /></g><circle cx="208" cy="112" r="14" fill="#19b8d1" /><path d="m201 112 5 5 9-11" fill="none" stroke="#fff" strokeWidth="3" /></>,
};

export default function HomeIllustration({ scene = 'growth', className = '' }) {
    return <svg className={`home-illustration ${className}`} viewBox="0 0 260 190" fill="none" aria-hidden="true" focusable="false">
        <ellipse cx="130" cy="169" rx="111" ry="5" fill="#a7b5cf" opacity=".18" />
        <circle cx="125" cy="91" r="73" fill="#a7b5ef" opacity=".08" />
        {scenes[scene]}
    </svg>;
}
