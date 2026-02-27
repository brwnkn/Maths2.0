import { useRef, useState } from "react";

export default function App() {
  const canvas = useRef();
  const [drawing, setDrawing] = useState(false);
  const [eraser, setEraser] = useState(false);
  const [showHi, setShowHi] = useState(false);

  const getPos = e => {
    const r = canvas.current.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const start = e => {
    const ctx = canvas.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(...getPos(e));
    setDrawing(true);
  };

  const draw = e => {
    if (!drawing) return;
    const ctx = canvas.current.getContext("2d");
    ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    ctx.lineWidth = eraser ? 20 : 3;
    ctx.lineTo(...getPos(e));
    ctx.stroke();
  };

  const clear = () => {
    const ctx = canvas.current.getContext("2d");
    ctx.clearRect(0, 0, canvas.current.width, canvas.current.height);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: 20 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setEraser(false)} style={{ fontWeight: !eraser ? "bold" : "normal" }}>✏️ Pen</button>
        <button onClick={() => setEraser(true)} style={{ fontWeight: eraser ? "bold" : "normal" }}>🧹 Eraser</button>
        <button onClick={clear}>🗑️ Clear</button>
        <button onClick={() => setShowHi(!showHi)}>Say Hi</button>
      </div>
      {showHi && (
        <div style={{ width: 600, minHeight: 80, border: "1px solid #ccc", borderRadius: 8, padding: "12px 16px", background: "#f9f9f9" }}>
          <div style={{ fontSize: 12, fontWeight: "bold", color: "#888", marginBottom: 6 }}>SOLUTION</div>
          <div>hi</div>
        </div>
      )}
      <canvas
        ref={canvas} width={600} height={400}
        style={{ border: "1px solid #ccc", cursor: "crosshair", borderRadius: 8 }}
        onMouseDown={start}
        onMouseMove={draw}
        onMouseUp={() => setDrawing(false)}
        onMouseLeave={() => setDrawing(false)}
      />
    </div>
  );
}
