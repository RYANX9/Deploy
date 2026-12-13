"use client";
import { useState } from "react";
const bars = [40, 70, 55, 100, 85, 120];
const pages = [
  { route: "/shop", file: "app/shop/page.js", body: <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, padding: 16 }}>{[0, 1, 2, 3].map((i) => <div key={i}><div style={{ height: 48, background: "#dcdcdc" }} /><div style={{ height: 8, width: "70%", background: "#0f0f0f", marginTop: 8 }} /><div style={{ height: 8, width: "40%", background: "#dcdcdc", marginTop: 6 }} /></div>)}</div> },
  { route: "/dashboard", file: "app/dashboard/page.js", body: <div style={{ display: "flex", alignItems: "flex-end", gap: 10, padding: 16, height: 170 }}>{bars.map((h, i) => <div key={i} style={{ flex: 1, height: h, background: i === 5 ? "var(--a)" : "#0f0f0f" }} />)}</div> },
  { route: "/chat", file: "app/chat/page.js", body: <div style={{ padding: 16 }}><div style={{ height: 30, width: "60%", background: "#dcdcdc", borderRadius: 6 }} /><div style={{ height: 30, width: "50%", background: "var(--a)", borderRadius: 6, margin: "12px 0 12px auto" }} /><div style={{ height: 30, width: "72%", background: "#dcdcdc", borderRadius: 6 }} /></div> },
  { route: "/blog", file: "app/blog/page.js", body: <div style={{ padding: 16 }}><div style={{ height: 16, width: "70%", background: "#0f0f0f" }} />{[100, 94, 88, 56].map((w, i) => <div key={i} style={{ height: 8, width: w + "%", background: "#dcdcdc", marginTop: i ? 8 : 20 }} />)}</div> },
];
export default function Stack() {
  const [a, setA] = useState(0);
  const [t, setT] = useState({ rx: 56, rz: -32 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    setT({ rx: 56 - y * 18, rz: -32 + x * 26 });
  };
  return (
    <div>
      <div className="scene" onMouseMove={move} onMouseLeave={() => setT({ rx: 56, rz: -32 })}>
        <div className="stage" style={{ transform: `rotateX(${t.rx}deg) rotateZ(${t.rz}deg)` }}>
          {pages.map((p, i) => (
            <button key={p.route} className="lay" onClick={() => setA(i)} aria-label={`Bring ${p.route} forward`} style={{ transform: `translateZ(${i * 60 + (i === a ? 110 : 0)}px)` }}>
              <div className="bar2 mono">{p.route}</div>{p.body}
            </button>
          ))}
        </div>
      </div>
      <div className="stack-file-label mono">{pages[a].file}</div>
    </div>
  );
}