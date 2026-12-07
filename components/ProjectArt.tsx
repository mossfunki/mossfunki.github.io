/**
 * Small diagrams for each project tile. Charts use real numbers from the
 * project READMEs; diagrams are labelled as diagrams, not data.
 */

const INK = '#E8ECF1';
const MIST = '#97A3B3';
const LINE = 'rgba(205,215,230,0.25)';
const PRIMER = '#B9C25A';

function Box({ x, y, w, label, sub, accent = false }: { x: number; y: number; w: number; label: string; sub?: string; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={54} rx={8} fill="rgba(255,255,255,0.04)" stroke={accent ? PRIMER : LINE} />
      <text x={x + w / 2} y={y + (sub ? 24 : 32)} textAnchor="middle" fill={INK} fontSize="13" fontWeight="600">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + 42} textAnchor="middle" fill={MIST} fontSize="11">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke={MIST} strokeWidth="1.25" fill="none">
      <line x1={x1} y1={y} x2={x2 - 5} y2={y} />
      <path d={`M${x2 - 9} ${y - 4} L${x2 - 3} ${y} L${x2 - 9} ${y + 4}`} />
    </g>
  );
}

function Pipeline() {
  return (
    <svg viewBox="0 0 480 220" className="h-full w-full" role="img" aria-label="Data flow: AS400 database, Python and SQL pipeline, daily tracking view">
      <Box x={20} y={83} w={120} label="AS400 (DB2)" sub="ERP records" />
      <Arrow x1={140} x2={180} y={110} />
      <Box x={180} y={83} w={120} label="Python + SQL" sub="pyodbc queries" />
      <Arrow x1={300} x2={340} y={110} />
      <Box x={340} y={83} w={120} label="Tracking view" sub="risks, same day" accent />
      <text x={240} y={190} textAnchor="middle" fill={MIST} fontSize="11">
        Replaced about 12 hours a week of manual tracking
      </text>
    </svg>
  );
}

const MAPE = [
  { sku: 'Beverages', prophet: 7.8, xgb: 11.2 },
  { sku: 'Snacks', prophet: 8.1, xgb: 12.4 },
  { sku: 'Merch', prophet: 9.2, xgb: 13.8 },
  { sku: 'Accessories', prophet: 8.0, xgb: 11.9 },
  { sku: 'Apparel', prophet: 8.6, xgb: 14.1 },
];

function ForecastChart() {
  const max = 15;
  const x0 = 96;
  const w = 340;
  return (
    <svg viewBox="0 0 480 220" className="h-full w-full" role="img" aria-label="Forecast error by product group: Prophet 7.8 to 9.2 percent, XGBoost 11.2 to 14.1 percent">
      {MAPE.map((m, i) => {
        const y = 26 + i * 34;
        return (
          <g key={m.sku}>
            <text x={x0 - 10} y={y + 11} textAnchor="end" fill={MIST} fontSize="11">
              {m.sku}
            </text>
            <rect x={x0} y={y} width={(m.xgb / max) * w} height={7} rx={3.5} fill="rgba(255,255,255,0.22)" />
            <rect x={x0} y={y + 10} width={(m.prophet / max) * w} height={7} rx={3.5} fill={PRIMER} />
            <text x={x0 + (m.prophet / max) * w + 6} y={y + 17} fill={INK} fontSize="10">
              {m.prophet}%
            </text>
          </g>
        );
      })}
      <g fontSize="10" fill={MIST}>
        <rect x={x0} y={202} width={10} height={6} rx={3} fill={PRIMER} />
        <text x={x0 + 15} y={208}>Prophet MAPE</text>
        <rect x={x0 + 105} y={202} width={10} height={6} rx={3} fill="rgba(255,255,255,0.22)" />
        <text x={x0 + 120} y={208}>XGBoost MAPE</text>
      </g>
    </svg>
  );
}

function FreightFlow() {
  return (
    <svg viewBox="0 0 480 220" className="h-full w-full" role="img" aria-label="Data flow: BTS freight data and Census data, combined into a Streamlit dashboard">
      <Box x={20} y={40} w={130} label="BTS FAF5" sub="freight, 2018–2022" />
      <Box x={20} y={126} w={130} label="Census ACS" sub="county economics" />
      <g stroke={MIST} strokeWidth="1.25" fill="none">
        <path d="M150 67 C 180 67, 180 110, 205 110" />
        <path d="M150 153 C 180 153, 180 110, 205 110" />
      </g>
      <Arrow x1={200} x2={215} y={110} />
      <Box x={215} y={83} w={110} label="Pipeline" sub="reshape, aggregate" />
      <Arrow x1={325} x2={350} y={110} />
      <Box x={350} y={83} w={110} label="Dashboard" sub="WA, OR, ID" accent />
    </svg>
  );
}

function Isochrones() {
  const rings = [
    { r: 92, label: '30 min', o: 0.08 },
    { r: 64, label: '20 min', o: 0.14 },
    { r: 36, label: '10 min', o: 0.3 },
  ];
  return (
    <svg viewBox="0 0 480 220" className="h-full w-full" role="img" aria-label="Diagram of 10, 20 and 30 minute drive-time rings around a distribution hub">
      {rings.map((g) => (
        <g key={g.label}>
          <circle cx={200} cy={110} r={g.r} fill={`rgba(185,194,90,${g.o})`} stroke="rgba(185,194,90,0.55)" strokeDasharray="3 4" />
          <text x={200 + g.r + 8} y={110 - g.r * 0.35} fill={MIST} fontSize="11">
            {g.label}
          </text>
        </g>
      ))}
      <circle cx={200} cy={110} r={5} fill={INK} />
      <text x={200} y={132} textAnchor="middle" fill={INK} fontSize="11">
        Hub
      </text>
      <text x={470} y={208} textAnchor="end" fill={MIST} fontSize="10">
        Diagram
      </text>
    </svg>
  );
}

const ART: Record<string, () => JSX.Element> = {
  'WO-01': Pipeline,
  'WO-02': ForecastChart,
  'WO-03': FreightFlow,
  'WO-04': Isochrones,
};

export default function ProjectArt({ code }: { code: string }) {
  const Art = ART[code];
  return Art ? <Art /> : null;
}
