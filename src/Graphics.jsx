import { useEffect, useRef, useState } from "react";
import {
  animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform,
} from "motion/react";

const ICONS = {
  chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  filter: <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />,
  search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>,
  chart: <path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3" />,
  target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
  download: <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />,
  arrow: <path d="M7 17 17 7M7 7h10v10" />,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  copy: <><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  cap: <path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 3 9 3 12 0v-5M22 10v6" />,
};

export function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export function Counter({ value, decimals = 0, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, {
      duration: 1.6, ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { if (ref.current) ref.current.textContent = prefix + v.toFixed(decimals) + suffix; },
    });
    return () => c.stop();
  }, [inView, value, decimals, prefix, suffix]);
  return <span ref={ref}>{prefix}{value.toFixed(decimals)}{suffix}</span>;
}

// Smooth path through points using horizontal cubic control points.
const smooth = (pts) =>
  pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x},${y}`;
    const [px, py] = pts[i - 1];
    const mx = (px + x) / 2;
    return `${d} C${mx},${py} ${mx},${y} ${x},${y}`;
  }, "");

const SERIES = [
  [62, 58, 70, 64, 82, 76, 96, 90, 118, 128],
  [55, 66, 60, 78, 72, 90, 86, 108, 112, 132],
];
const toPts = (s) => s.map((v, i) => [i * (400 / (s.length - 1)), 150 - v]);

export function HeroDashboard() {
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setK((n) => (n + 1) % SERIES.length), 2800);
    return () => clearInterval(t);
  }, [reduce]);

  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 14 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const pts = toPts(SERIES[k]);
  const line = smooth(pts);
  const area = `${line} L400,150 L0,150 Z`;
  const last = pts[pts.length - 1];
  const donut = [
    { label: "WhatsApp", v: 0.46, c: "#e8a800" },
    { label: "RCS", v: 0.32, c: "#1f1a12" },
    { label: "SMS", v: 0.22, c: "#b5472b" },
  ];
  let acc = 0;

  return (
    <div className="hero-visual" onPointerMove={onMove} onPointerLeave={() => { mx.set(0); my.set(0); }}
      role="img" aria-label="Illustration of an analytics dashboard with a revenue trend line, channel split donut chart and KPI tiles">
      <motion.div className="dash glass" style={{ rotateX: rx, rotateY: ry }}
        initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
        <div className="dash-head">
          <div><span className="dot-live" /> Campaign performance</div>
          <div className="dash-tabs"><span className="on">Q3</span><span>Q2</span><span>Q1</span></div>
        </div>

        <div className="dash-kpis">
          {[["ROI", "+20%", "#1f1a12"], ["Reporting", "−35%", "#b5472b"], ["KPIs", "10+", "#a87400"]].map(([l, v, c], i) => (
            <motion.div key={l} className="dash-kpi" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.12 }}>
              <small>{l}</small><b style={{ color: c }}>{v}</b>
            </motion.div>
          ))}
        </div>

        <svg viewBox="0 0 400 150" className="dash-line" aria-hidden="true">
          <defs>
            <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ffc928" stopOpacity=".7" />
              <stop offset="1" stopColor="#ffc928" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="stroke" x1="0" x2="1">
              <stop offset="0" stopColor="#6b5a3a" /><stop offset="1" stopColor="#1f1a12" />
            </linearGradient>
          </defs>
          {[30, 70, 110].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} className="grid-line" />)}
          <motion.path d={area} fill="url(#area)" animate={{ d: area }} initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }} transition={{ duration: 1.2, ease: "easeInOut" }} />
          <motion.path d={line} fill="none" stroke="url(#stroke)" strokeWidth="2.2" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1, d: line }}
            transition={{ pathLength: { duration: 1.8, delay: 0.6, ease: "easeInOut" }, d: { duration: 1.2, ease: "easeInOut" } }} />
          <motion.circle r="5.5" fill="#ffc928" stroke="#1f1a12" strokeWidth="2"
            initial={{ cx: last[0], cy: last[1], opacity: 0 }} animate={{ cx: last[0], cy: last[1], opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut", opacity: { delay: 2.2 } }} />
        </svg>

        <div className="dash-bottom">
          <svg viewBox="0 0 42 42" className="donut" aria-hidden="true">
            <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(31,26,18,.06)" strokeWidth="5" />
            {donut.map((s) => {
              const offset = 25 - acc * 100;
              acc += s.v;
              return (
                <motion.circle key={s.label} cx="21" cy="21" r="15.9" fill="none" stroke={s.c} strokeWidth="5"
                  strokeDashoffset={offset} pathLength="100"
                  initial={{ strokeDasharray: "0 100" }} animate={{ strokeDasharray: `${s.v * 100 - 1.5} ${100 - s.v * 100 + 1.5}` }}
                  transition={{ duration: 1.2, delay: 1 }} />
              );
            })}
          </svg>
          <ul className="legend">
            {donut.map((s) => <li key={s.label}><i style={{ background: s.c }} />{s.label}</li>)}
          </ul>
          <div className="mini-bars" aria-hidden="true">
            {[40, 65, 50, 85, 70, 100].map((h, i) => (
              <motion.i key={i} style={{ height: `${h}%` }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
                transition={{ delay: 1.1 + i * 0.07, type: "spring", stiffness: 120, damping: 14 }} />
            ))}
          </div>
        </div>
      </motion.div>

      {[
        { t: "500K+ rows in SQL", cls: "chip-a", d: 1.4 },
        { t: "BRD signed off ✓", cls: "chip-b", d: 1.6 },
        { t: "Power BI · auto-refresh", cls: "chip-c", d: 1.8 },
      ].map((c) => (
        <motion.div key={c.t} className={`float-chip glass ${c.cls}`}
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{ opacity: { delay: c.d }, scale: { delay: c.d }, y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: c.d } }}>
          {c.t}
        </motion.div>
      ))}
    </div>
  );
}

export function BarsChart() {
  const bars = [48, 72, 100, 64, 82, 38, 56];
  return (
    <div className="mini-chart" aria-hidden="true">
      <div className="mini-chart-cap"><span>Revenue by category</span><span>illustrative</span></div>
      <div className="bars">
        {bars.map((h, i) => (
          <motion.div key={i} className={`bar ${h === 100 ? "top" : ""}`} style={{ height: `${h}%` }}
            initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 90, damping: 14 }}>
            {h === 100 && <span className="bar-flag">Top SKU group</span>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function PrePostChart() {
  const groups = [["Revenue", 52, 84], ["Footfall", 44, 70], ["Conversion", 36, 64]];
  return (
    <div className="mini-chart" aria-hidden="true">
      <div className="mini-chart-cap">
        <span><i className="lg pre" />Pre <i className="lg post" />Post campaign</span><span>illustrative</span>
      </div>
      <div className="bars grouped">
        {groups.map(([label, a, b], i) => (
          <div key={label} className="group">
            <div className="pair">
              {[a, b].map((h, j) => (
                <motion.div key={j} className={`bar ${j ? "post" : "pre"}`} style={{ height: `${h}%` }}
                  initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.6 }}
                  transition={{ delay: i * 0.15 + j * 0.25, type: "spring", stiffness: 90, damping: 14 }} />
              ))}
            </div>
            <small>{label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkillGraph({ groups }) {
  const [hover, setHover] = useState(null);
  const C = 420, R = 250, HUB = 125;
  const rad = (a) => (a * Math.PI) / 180;
  const nodes = groups.flatMap((g, gi) =>
    g.items.map((label, i) => ({ label, gi, color: g.color, a: -90 + gi * 120 + (i - 2.5) * 17 })));

  return (
    <svg viewBox="0 0 840 840" className="skill-graph" role="img"
      aria-label={groups.map((g) => `${g.name}: ${g.items.join(", ")}`).join(". ")}>
      <defs>
        <radialGradient id="core"><stop offset="0" stopColor="#ffd95a" /><stop offset="1" stopColor="#e8a800" /></radialGradient>
      </defs>
      {[HUB, R].map((r) => <circle key={r} cx={C} cy={C} r={r} className="orbit" />)}

      {groups.map((g, gi) => {
        const a = rad(-90 + gi * 120), hx = C + HUB * Math.cos(a), hy = C + HUB * Math.sin(a);
        const dim = hover !== null && hover !== gi;
        return (
          <g key={g.name} opacity={dim ? 0.18 : 1} style={{ transition: "opacity .3s" }}
            onPointerEnter={() => setHover(gi)} onPointerLeave={() => setHover(null)}>
            <motion.line x1={C} y1={C} x2={hx} y2={hy} stroke={g.color} strokeWidth="2"
              initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + gi * 0.15 }} />
            {nodes.filter((n) => n.gi === gi).map((n, i) => {
              const x = C + R * Math.cos(rad(n.a)), y = C + R * Math.sin(rad(n.a));
              const flip = Math.cos(rad(n.a)) < 0;
              return (
                <g key={n.label}>
                  <motion.path d={`M${hx},${hy} Q${(hx + x) / 2 + (C - x) * 0.08},${(hy + y) / 2 + (C - y) * 0.08} ${x},${y}`}
                    fill="none" stroke={g.color} strokeOpacity=".55" strokeWidth="1.3"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 + gi * 0.15 + i * 0.06 }} />
                  <motion.circle cx={x} cy={y} r="7" fill="#fffaf0" stroke={g.color} strokeWidth="2.5"
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: 1 + gi * 0.15 + i * 0.06, type: "spring" }} />
                  <motion.text className="skill-label"
                    transform={`translate(${C + (R + 18) * Math.cos(rad(n.a))},${C + (R + 18) * Math.sin(rad(n.a))}) rotate(${flip ? n.a + 180 : n.a})`}
                    textAnchor={flip ? "end" : "start"} dominantBaseline="middle"
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                    transition={{ delay: 1.2 + gi * 0.15 + i * 0.06 }}>
                    {n.label}
                  </motion.text>
                </g>
              );
            })}
            <motion.g initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
              transition={{ delay: 0.5 + gi * 0.15, type: "spring" }}>
              <circle cx={hx} cy={hy} r="34" fill={g.color} fillOpacity=".14" stroke={g.color} strokeWidth="2" />
              <text x={hx} y={hy} className="hub-label" textAnchor="middle" dominantBaseline="middle" fill={g.color}>{g.name}</text>
            </motion.g>
          </g>
        );
      })}

      <circle cx={C} cy={C} r="54" fill="url(#core)" opacity=".35" className="pulse" />
      <circle cx={C} cy={C} r="40" fill="url(#core)" />
      <text x={C} y={C} className="core-label" textAnchor="middle" dominantBaseline="middle">KR</text>
    </svg>
  );
}

export function Globe() {
  const reduce = useReducedMotion();
  const R = 480, cx = 500, cy = 500;
  const orbit = "M-610,0 a610,74 0 1,0 1220,0 a610,74 0 1,0 -1220,0";
  return (
    <svg className="globe" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id="sphere" cx="50%" cy="12%" r="80%">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset=".3" stopColor="#ffe68a" />
          <stop offset=".62" stopColor="#ffc928" />
          <stop offset="1" stopColor="#e09a00" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset=".78" stopColor="#ffc928" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffc928" stopOpacity="0" />
        </radialGradient>
        <clipPath id="globe-clip"><circle cx={cx} cy={cy} r={R} /></clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={R + 70} fill="url(#halo)" />
      <circle cx={cx} cy={cy} r={R} fill="url(#sphere)" />
      <g clipPath="url(#globe-clip)" className="globe-lines">
        {[10, 22, 34, 46, 58, 70, 81].map((deg) => {
          const a = (deg * Math.PI) / 180, rx = R * Math.cos(a);
          return <ellipse key={deg} cx={cx} cy={cy - R * Math.sin(a)} rx={rx} ry={rx * 0.09} />;
        })}
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse key={i} className="meridian" cx={cx} cy={cy} rx={R} ry={R} style={{ animationDelay: `${-i * 1.6}s` }} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fffaf0" strokeOpacity=".9" strokeWidth="2.5" />
      <g transform={`translate(${cx} 250) rotate(-7)`}>
        <path d={orbit} className="orbit-ring" />
        <circle r="7" fill="#1f1a12" stroke="#ffc928" strokeWidth="3">
          {!reduce && <animateMotion dur="18s" repeatCount="indefinite" path={orbit} keyPoints="0;1" keyTimes="0;1" calcMode="linear" />}
        </circle>
      </g>
    </svg>
  );
}

export function Magnetic({ children }) {
  const x = useSpring(0, { stiffness: 200, damping: 15 }), y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.div style={{ x, y, display: "inline-block" }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}
