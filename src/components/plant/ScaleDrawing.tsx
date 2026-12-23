/** Three vessels of the same shape, drawn to one scale. Length grows with the cube root of volume: 1, 4.64 and 17.1. */
const VESSELS = [
  { litres: "1 litre", place: "Laboratory", x: 30, size: 1 },
  { litres: "100 litres", place: "Pilot", x: 120, size: 4.642 },
  { litres: "5,000 litres", place: "Plant", x: 300, size: 17.1 },
];
/** Height of the one-litre vessel in the drawing. */
const UNIT = 19;
const FLOOR = 345;

export const ScaleDrawing = () => (
  <figure>
    <svg viewBox="0 0 600 400" className="w-full" role="img" aria-label="A 1-litre, a 100-litre and a 5,000-litre vessel drawn to the same scale. The largest is 17 times as tall as the smallest.">
      <path d={`M0 ${FLOOR + 3}H600`} stroke="var(--empty)" strokeWidth="6" />
      {VESSELS.map(({ litres, place, x, size }) => (
        <g key={litres}>
          <g transform={`translate(${x} ${FLOOR - UNIT * size}) scale(${(UNIT * size) / 120})`} className="machine">
            <path d="M0 24Q0 0 45 0Q90 0 90 24V92Q90 120 45 120Q0 120 0 92Z" vectorEffect="non-scaling-stroke" />
            <path d="M2 44H88V92Q88 118 45 118Q2 118 2 92Z" className="inside" />
          </g>
          <text x={x} y="368" className="fill-ink font-plate text-[17px] font-semibold">
            {litres}
          </text>
          <text x={x} y="388" className="fill-muted text-[15px]">
            {place}
          </text>
        </g>
      ))}
    </svg>
    <figcaption className="small mt-3 text-muted">Example sizes, drawn to one scale. This is not our equipment list.</figcaption>
  </figure>
);
