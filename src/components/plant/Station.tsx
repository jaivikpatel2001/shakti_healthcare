import Image from "next/image";
import type { Step } from "@/content/process";

/** Space between two machines in drawing units. The pipe that joins them is the S of the logo, stretched to fit. */
export const PITCH = 880;

const bolts = (r: number, count: number, size = 6) =>
  Array.from({ length: count }, (_, i) => {
    const a = ((i + 0.5) / count) * Math.PI * 2;
    return <circle key={i} cx={(Math.cos(a) * r).toFixed(1)} cy={(Math.sin(a) * r).toFixed(1)} r={size} />;
  });
const legs = (x: number, top: number) => (
  <path d={`M${-x} ${top}V296M${x} ${top}V296M${-x - 22} 300H${-x + 22}M${x - 22} 300H${x + 22}`} className="heavy" />
);
const flange = (x: number, y: number, w = 56) => <rect x={x - w / 2} y={y} width={w} height="12" rx="3" />;
const gauge = (x: number, y: number) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="26" />
    <path d="M-15 11A19 19 0 1 1 15 11" className="thin" />
    <path d="M0 0L11 -12" className="needle" />
  </g>
);

/** Seven machines, each built around the same round glass at 0, 0. Classes: `heavy`, `thin` and `lit` change a line, the rest names what moves. */
const machines: Record<Step["id"], React.ReactNode> = {
  charge: (
    <>
      <path d="M-268 118V296M268 118V296M-292 300H-244M244 300H292" className="heavy" />
      <path d="M-226 -196H226V54L62 236V262H-62V236L-226 54Z" />
      <rect x="-246" y="-214" width="492" height="20" rx="5" />
      <path d="M-268 92H-206M268 92H206" className="heavy" />
      <rect x="-300" y="92" width="64" height="28" rx="6" />
      <rect x="236" y="92" width="64" height="28" rx="6" />
      <g className="tip">
        <rect x="-150" y="-322" width="96" height="74" rx="8" transform="rotate(24 -102 -285)" />
        <path d="M-126 -326V-252M-88 -326V-252" className="thin" transform="rotate(24 -102 -285)" />
      </g>
      <path d="M-46 -262C-20 -258 -8 -240 -6 -214M-34 -274C-4 -268 10 -246 12 -214" className="thin lit pour" />
      <rect x="292" y="-120" width="104" height="66" rx="10" />
      <path d="M308 -98H380M308 -84H356" className="thin lit" />
      <path d="M344 -54V92" className="thin" />
      {flange(0, 256, 150)}
    </>
  ),
  react: (
    <>
      {legs(196, 176)}
      <path d="M-222 -72H-196V128C-196 226 196 226 196 128V-72H222V134C222 262 -222 262 -222 134Z" />
      <path d="M-196 -140C-196 -226 196 -226 196 -140V128C196 226 -196 226 -196 128Z" />
      <path d="M-210 -156H210" className="heavy" />
      <rect x="-36" y="-346" width="72" height="66" rx="8" />
      <path d="M-36 -330H36M-36 -314H36M-36 -298H36" className="thin" />
      <path d="M-24 -280H24L40 -204H-40Z" />
      <rect x="92" y="-250" width="34" height="42" />
      {flange(109, -258)}
      <rect x="-126" y="-250" width="34" height="42" />
      {flange(-109, -258)}
      <path d="M222 96H282M222 -40H282M-222 -40H-262" className="heavy lit" />
      <rect x="276" y="80" width="12" height="32" />
      <rect x="276" y="-56" width="12" height="32" />
      {gauge(256, -150)}
      <path d="M232 -136L196 -120" className="thin" />
      <rect x="-20" y="234" width="40" height="28" />
      {flange(0, 258, 70)}
    </>
  ),
  crystallise: (
    <>
      {legs(200, 70)}
      <path d="M-204 -168C-204 -232 204 -232 204 -168V62L44 240H-44L-204 62Z" />
      <path d="M-218 -170H218" className="heavy" />
      {[-140, -106, -72, -38, -4, 30].map((y) => (
        <path key={y} d={`M-204 ${y}A13 13 0 0 0 -204 ${y + 26}M204 ${y}A13 13 0 0 1 204 ${y + 26}`} className="lit" />
      ))}
      <path d="M-218 -127H-268V-250M218 43H284" className="heavy lit" />
      <rect x="-28" y="-316" width="56" height="50" rx="8" />
      <path d="M-16 -266H16L26 -212H-26Z" />
      <path d="M112 -296V-206M104 -296H120" className="heavy" />
      <circle cx="112" cy="-304" r="12" />
      {gauge(280, -150)}
      <path d="M254 -150H124V-206" className="thin" />
      <rect x="-32" y="238" width="64" height="16" rx="3" />
      {flange(0, 256, 84)}
    </>
  ),
  separate: (
    <>
      <path d="M-178 160L-226 266H226L178 160Z" />
      <rect x="-262" y="264" width="524" height="16" rx="4" />
      {[-210, -70, 70, 210].map((x) => (
        <path key={x} d={`M${x - 13} 282H${x + 13}L${x - 13} 288H${x + 13}L${x - 13} 294H${x + 13}`} className="thin" />
      ))}
      <path d="M-286 300H286" className="heavy" />
      <rect x="226" y="34" width="116" height="150" rx="14" />
      <path d="M246 60H322M246 78H322M246 96H322M246 114H322" className="thin" />
      <circle r="236" />
      <circle r="214" className="thin" />
      <g className="whirl">{bolts(225, 16, 5)}</g>
      <circle r="196" />
      <rect x="-268" y="-72" width="58" height="34" rx="6" />
      <rect x="-268" y="38" width="58" height="34" rx="6" />
      <rect x="186" y="-20" width="68" height="40" rx="10" />
      <path d="M150 196C190 226 250 220 300 220H352" className="heavy lit" />
    </>
  ),
  dry: (
    <>
      <path d="M-330 296V-6M330 296V-6M-366 300H-294M294 300H366" className="heavy" />
      <rect x="-372" y="-46" width="96" height="92" rx="12" />
      <path d="M-356 -22H-292M-356 -4H-292M-356 14H-292" className="thin" />
      <rect x="290" y="-34" width="70" height="68" rx="10" />
      <path d="M-276 0H-232M290 0H232" className="heavy" />
      <path d="M360 0H392V-190" className="heavy lit" />
      {gauge(356, -110)}
      <g className="tumble">
        <path d="M-62 -254H62L232 -46V46L62 254H-62L-232 46V-46Z" />
        <path d="M-70 -232L-214 -46M70 -232L214 -46M-70 232L-214 46M70 232L214 46" className="thin" />
        <rect x="-78" y="-272" width="156" height="18" rx="4" />
        <rect x="-78" y="254" width="156" height="18" rx="4" />
        <rect x="-250" y="-30" width="24" height="60" rx="4" />
        <rect x="226" y="-30" width="24" height="60" rx="4" />
      </g>
    </>
  ),
  mill: (
    <>
      <path d="M-208 226H208V296H-208Z" />
      {[-168, -56, 56, 168].map((x) => (
        <path key={x} d={`M${x - 14} 196H${x + 14}L${x - 14} 205H${x + 14}L${x - 14} 214H${x + 14}L${x - 14} 223H${x + 14}`} className="thin" />
      ))}
      <path d="M-236 300H236" className="heavy" />
      <g className="shake">
        <path d="M206 34H262L324 104V146H282V120L236 68H206Z" />
        <path d="M-206 -54H-262L-324 16V58H-282V32L-236 -20H-206Z" />
        <path d="M-214 -154C-214 -214 214 -214 214 -154V186H-214Z" />
        <rect x="-228" y="-164" width="456" height="16" rx="4" />
        <rect x="-228" y="178" width="456" height="16" rx="4" />
        <path d="M-214 -44H-166M214 -44H166M-214 66H-166M214 66H166" className="heavy" />
      </g>
      <path d="M-82 -334H82L46 -272H-46Z" />
      <rect x="-60" y="-272" width="120" height="58" rx="10" />
      <g className="whirl" style={{ transformOrigin: "0 -243px", transformBox: "view-box" }}>
        <path d="M0 -264V-222M-21 -243H21M-15 -258L15 -228M15 -258L-15 -228" />
      </g>
    </>
  ),
  pack: (
    <>
      <path d="M-196 -206H196V232Q196 252 176 252H-176Q-196 252 -196 232Z" />
      <path d="M-196 -186H196M-196 206H196" className="thin" />
      <rect x="-212" y="-232" width="424" height="30" rx="8" />
      <path d="M212 -217H256Q268 -217 268 -204V-150" className="heavy" />
      <rect x="-272" y="252" width="544" height="18" rx="4" />
      {[-232, -174, -116, -58, 0, 58, 116, 174, 232].map((x) => (
        <circle key={x} cx={x} cy="286" r="13" className="roll" />
      ))}
      <path d="M-46 -346H46V-300L22 -270H-22L-46 -300Z" />
      <path d="M0 -268V-236" className="heavy lit pour" />
      <rect x="288" y="-60" width="104" height="66" rx="10" />
      <path d="M304 -38H376M304 -24H352" className="thin lit" />
      <path d="M340 6V252" className="thin" />
    </>
  ),
};

/** How far each machine is from the pipe above and below it. */
const ENDS: Record<Step["id"], [top: number, bottom: number]> = {
  charge: [0, 268],
  react: [-346, 270],
  crystallise: [-316, 268],
  separate: [-236, 266],
  dry: [-272, 272],
  mill: [-334, 296],
  pack: [-346, 0],
};

const order = Object.keys(machines) as Step["id"][];

/**
 * One machine of the line. In the scroll story the live picture shows through the glass; elsewhere `still` puts a picture and the ring there.
 * `linked` adds the pipe to the next machine.
 */
export function Station({ id, still, linked = false, className = "" }: { id: Step["id"]; still?: string; linked?: boolean; className?: string }) {
  const next = order[order.indexOf(id) + 1];
  const machine = (
    <svg viewBox="-400 -360 800 680" className={`station overflow-visible ${still ? "block w-full" : className}`} aria-hidden>
      {linked && next && (
        <g fill="none" strokeWidth="20">
          {["var(--empty)", "var(--pipe)"].map((stroke, i) => (
            <path key={stroke} d={`M0 ${ENDS[id][1]}V304Q0 330 26 330H414Q440 330 440 304V-364Q440 -390 466 -390H${PITCH - 26}Q${PITCH} -390 ${PITCH} -364V${ENDS[next][0]}`} pathLength="1" stroke={stroke} className={i ? "run" : ""} />
          ))}
        </g>
      )}
      <g className="body">{machines[id]}</g>
    </svg>
  );
  if (!still) return machine;
  return (
    <div className={`relative ${className}`}>
      {machine}
      {/* The glass is 300 of the drawing's 800 units wide, and starts 250 from the left and 210 of 680 from the top. */}
      <Image src={still} alt="" width={300} height={300} sizes="14rem" className="absolute left-[31.25%] top-[30.88%] w-[37.5%] rounded-full" />
      <svg viewBox="-400 -360 800 680" className="absolute inset-0 size-full" aria-hidden>
        <Ring />
      </svg>
    </div>
  );
}

/** The bolted steel ring of a sight glass, 150 units to the inner edge. Only where you look into a machine; other pictures stand on their own. */
export const Ring = () => <image href="/images/scope/ring.webp" x="-200" y="-200" width="400" height="400" className="ring" />;
