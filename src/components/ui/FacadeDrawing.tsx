/**
 * Prédio em perspectiva (duas faces com janelas, platibanda em degraus e escada de obra),
 * no enquadramento da foto do topo da referência. Ocupa o lugar da foto enquanto ela não chega.
 */
type P = [number, number];

const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** ponto (u,v) dentro de um quadrilátero TL,TR,BR,BL */
const bil = (q: [P, P, P, P], u: number, v: number): P => lerp(lerp(q[0], q[1], u), lerp(q[3], q[2], u), v);
const poly = (pts: P[]) => pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

function Face({ q, cols, rows, win }: { q: [P, P, P, P]; cols: number; rows: number; win: [number, number] }) {
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const u0 = (c + (1 - win[0]) / 2) / cols;
      const u1 = (c + (1 + win[0]) / 2) / cols;
      const v0 = (r + 0.22) / rows;
      const v1 = (r + 0.22 + win[1]) / rows;
      const pts = [bil(q, u0, v0), bil(q, u1, v0), bil(q, u1, v1), bil(q, u0, v1)];
      cells.push(<polygon key={`${r}-${c}`} points={poly(pts)} fill="currentColor" fillOpacity={0.09} />);
      // peitoril
      const s0 = bil(q, u0 - 0.012, v1 + 0.012);
      const s1 = bil(q, u1 + 0.012, v1 + 0.012);
      cells.push(<line key={`s${r}-${c}`} x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} strokeWidth={2} />);
    }
  // fiadas de tijolo
  const courses = Array.from({ length: rows * 6 }, (_, i) => {
    const v = (i + 1) / (rows * 6);
    const a = bil(q, 0, v);
    const b = bil(q, 1, v);
    return <line key={`c${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={0.5} opacity={0.35} />;
  });
  return (
    <g>
      <polygon points={poly(q)} strokeWidth={1.6} fill="currentColor" fillOpacity={0.03} />
      {courses}
      {cells}
    </g>
  );
}

export default function FacadeDrawing({ className = "" }: { className?: string }) {
  const left: [P, P, P, P] = [
    [180, 260],
    [760, 150],
    [760, 1000],
    [180, 980],
  ];
  const right: [P, P, P, P] = [
    [760, 150],
    [1440, 300],
    [1440, 1000],
    [760, 1000],
  ];
  // platibanda em degraus (alvenaria inacabada)
  const steps: P[] = [];
  for (let i = 0; i <= 10; i++) {
    const a = lerp(left[0], left[1], i / 10);
    steps.push([a[0], a[1] - 34 - (i % 3) * 18]);
    const b = lerp(left[0], left[1], (i + 0.5) / 10);
    steps.push([b[0], a[1] - 34 - (i % 3) * 18]);
  }
  return (
    <svg viewBox="0 0 1440 1000" preserveAspectRatio="xMaxYMax slice" fill="none" stroke="currentColor" strokeLinejoin="round" className={className} aria-hidden>
      <Face q={left} cols={5} rows={7} win={[0.42, 0.52]} />
      <Face q={right} cols={5} rows={7} win={[0.4, 0.5]} />
      <polyline points={poly([left[0], ...steps, left[1]])} strokeWidth={1.4} />
      {/* escada de obra */}
      <g strokeWidth={1.4}>
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 520 + i * 70;
          return (
            <g key={i}>
              <line x1={240} y1={y} x2={430} y2={y - 18} />
              <line x1={240} y1={y} x2={240} y2={y + 70} opacity={0.6} />
              <line x1={430} y1={y - 18} x2={430} y2={y + 52} opacity={0.6} />
              <line x1={i % 2 ? 250 : 420} y1={i % 2 ? y : y - 17} x2={i % 2 ? 420 : 250} y2={i % 2 ? y + 52 : y + 70} strokeWidth={1} opacity={0.75} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
