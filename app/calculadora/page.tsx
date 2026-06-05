"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Zap, Waves, Activity } from "lucide-react";

type CalcMode = "V" | "I" | "R";
type VUnit = "V" | "mV";
type IUnit = "A" | "mA";
type RUnit = "Ω" | "kΩ" | "MΩ";

const COLOR_BANDS = [
  { name: "Negro",    color: "#1a1a1a", value: 0 },
  { name: "Marrón",   color: "#7b3f00", value: 1 },
  { name: "Rojo",     color: "#c0392b", value: 2 },
  { name: "Naranja",  color: "#e67e22", value: 3 },
  { name: "Amarillo", color: "#f1c40f", value: 4 },
  { name: "Verde",    color: "#27ae60", value: 5 },
  { name: "Azul",     color: "#2980b9", value: 6 },
  { name: "Violeta",  color: "#8e44ad", value: 7 },
  { name: "Gris",     color: "#95a5a6", value: 8 },
  { name: "Blanco",   color: "#ecf0f1", value: 9 },
];

const MULTIPLIERS = [
  { name: "Negro (×1)",    color: "#1a1a1a", factor: 1 },
  { name: "Marrón (×10)",  color: "#7b3f00", factor: 10 },
  { name: "Rojo (×100)",   color: "#c0392b", factor: 100 },
  { name: "Naranja (×1k)", color: "#e67e22", factor: 1000 },
  { name: "Amarillo (×10k)",color:"#f1c40f", factor: 10000 },
  { name: "Verde (×100k)", color: "#27ae60", factor: 100000 },
  { name: "Azul (×1M)",    color: "#2980b9", factor: 1000000 },
];

type Tab = "ohm" | "color";

const MODES: { id: CalcMode; label: string; color: string; glow: string }[] = [
  { id: "V", label: "Voltaje",     color: "var(--secondary)", glow: "rgba(59,130,246,0.25)" },
  { id: "I", label: "Corriente",   color: "var(--primary)",   glow: "rgba(0,212,170,0.25)" },
  { id: "R", label: "Resistencia", color: "#a78bfa",           glow: "rgba(139,92,246,0.25)" },
];

export default function CalculadoraPage() {
  const [tab, setTab] = useState<Tab>("ohm");
  const [mode, setMode] = useState<CalcMode>("V");
  const [voltage, setVoltage] = useState("");
  const [vUnit, setVUnit] = useState<VUnit>("V");
  const [current, setCurrent] = useState("");
  const [iUnit, setIUnit] = useState<IUnit>("A");
  const [resistance, setResistance] = useState("");
  const [rUnit, setRUnit] = useState<RUnit>("Ω");
  const [band1, setBand1] = useState(0);
  const [band2, setBand2] = useState(0);
  const [multiplier, setMultiplier] = useState(0);

  const getV = () => { const v = parseFloat(voltage); if (isNaN(v)) return NaN; return vUnit === "mV" ? v / 1000 : v; };
  const getI = () => { const i = parseFloat(current); if (isNaN(i)) return NaN; return iUnit === "mA" ? i / 1000 : i; };
  const getR = () => { const r = parseFloat(resistance); if (isNaN(r)) return NaN; if (rUnit === "kΩ") return r * 1000; if (rUnit === "MΩ") return r * 1_000_000; return r; };

  const formatResult = () => {
    const v = getV(), i = getI(), r = getR();
    if (mode === "V" && !isNaN(i) && !isNaN(r)) { const res = i * r; return res >= 1 ? `${res.toFixed(3)} V` : `${(res * 1000).toFixed(2)} mV`; }
    if (mode === "I" && !isNaN(v) && !isNaN(r) && r !== 0) { const res = v / r; return res < 0.01 ? `${(res * 1000).toFixed(3)} mA` : `${res.toFixed(5)} A`; }
    if (mode === "R" && !isNaN(v) && !isNaN(i) && i !== 0) { const res = v / i; if (res >= 1_000_000) return `${(res / 1_000_000).toFixed(3)} MΩ`; if (res >= 1000) return `${(res / 1000).toFixed(2)} kΩ`; return `${res.toFixed(2)} Ω`; }
    return "---";
  };

  const formula = { V: "V = I × R", I: "I = V ÷ R", R: "R = V ÷ I" }[mode];
  const colorResult = () => { const val = (band1 * 10 + band2) * MULTIPLIERS[multiplier].factor; if (val >= 1_000_000) return `${val / 1_000_000} MΩ`; if (val >= 1000) return `${val / 1000} kΩ`; return `${val} Ω`; };

  const inputClass = "flex-1 rounded-xl px-4 py-3 text-sm outline-none transition-all";
  const selectClass = "rounded-xl px-3 py-2 text-sm outline-none";

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl animate-fade-in-up space-y-8">
      {/* Header */}
      <div className="text-center">
        <div
          className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 border"
          style={{ background: "rgba(59,130,246,0.1)", borderColor: "rgba(59,130,246,0.25)", color: "var(--secondary)" }}
        >
          <Calculator className="w-8 h-8" />
        </div>
        <h1
          className="text-4xl font-extrabold mb-3"
          style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
        >
          Calculadora Eléctrica
        </h1>
        <p className="max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
          Herramientas para calcular la Ley de Ohm y leer el código de colores de resistencias.
        </p>
      </div>

      {/* Tab switcher */}
      <div
        className="flex rounded-xl p-1 mx-auto w-fit"
        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      >
        {([{ id: "ohm", label: "⚡ Ley de Ohm" }, { id: "color", label: "🎨 Código de Colores" }] as { id: Tab; label: string }[]).map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="relative px-5 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{ color: tab === t.id ? "var(--text)" : "var(--text-muted)" }}
          >
            {tab === t.id && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute inset-0 rounded-lg"
                style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "ohm" ? (
          <motion.section
            key="ohm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
          >
            {/* Left: Inputs */}
            <div
              className="rounded-3xl p-7 shadow-xl"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
                Ley de Ohm
              </h2>

              <div className="space-y-5">
                {/* Mode selector */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-muted)" }}>¿Qué calcular?</label>
                  <div className="grid grid-cols-3 gap-2">
                    {MODES.map(m => (
                      <button
                        key={m.id}
                        onClick={() => setMode(m.id)}
                        className="py-2.5 px-3 rounded-xl font-semibold text-sm border transition-all"
                        style={mode === m.id ? {
                          background: `${m.color}22`,
                          borderColor: `${m.color}60`,
                          color: m.color,
                          boxShadow: `0 0 12px ${m.glow}`,
                        } : {
                          background: "var(--surface-2)",
                          borderColor: "var(--border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {mode !== "V" && (
                  <div>
                    <label className="block text-sm font-medium mb-1.5 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                      <Zap className="w-4 h-4" style={{ color: "var(--secondary)" }} /> Voltaje (V)
                    </label>
                    <div className="flex gap-2">
                      <input type="number" value={voltage} onChange={e => setVoltage(e.target.value)} placeholder="Ej: 9"
                        className={inputClass} style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }} />
                      <select value={vUnit} onChange={e => setVUnit(e.target.value as VUnit)}
                        className={selectClass} style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>
                        <option>V</option><option>mV</option>
                      </select>
                    </div>
                  </div>
                )}

                {mode !== "I" && (
                  <div>
                    <label className="block text-sm font-medium mb-1.5 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                      <Waves className="w-4 h-4" style={{ color: "var(--primary)" }} /> Corriente (I)
                    </label>
                    <div className="flex gap-2">
                      <input type="number" value={current} onChange={e => setCurrent(e.target.value)} placeholder="Ej: 20"
                        className={inputClass} style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }} />
                      <select value={iUnit} onChange={e => setIUnit(e.target.value as IUnit)}
                        className={selectClass} style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>
                        <option>A</option><option>mA</option>
                      </select>
                    </div>
                  </div>
                )}

                {mode !== "R" && (
                  <div>
                    <label className="block text-sm font-medium mb-1.5 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                      <Activity className="w-4 h-4" style={{ color: "#a78bfa" }} /> Resistencia (R)
                    </label>
                    <div className="flex gap-2">
                      <input type="number" value={resistance} onChange={e => setResistance(e.target.value)} placeholder="Ej: 330"
                        className={inputClass} style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }} />
                      <select value={rUnit} onChange={e => setRUnit(e.target.value as RUnit)}
                        className={selectClass} style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>
                        <option>Ω</option><option>kΩ</option><option>MΩ</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Result */}
            <div
              className="rounded-3xl p-7 shadow-2xl flex flex-col justify-center min-h-[300px] relative overflow-hidden"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none"
                style={{ background: "rgba(0,212,170,0.06)" }}
              />
              <p className="text-sm text-center font-medium mb-3" style={{ color: "var(--text-muted)" }}>Resultado</p>
              <motion.div
                key={formatResult()}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="text-5xl md:text-6xl font-black text-center mb-6 tracking-tighter"
                style={{ color: formatResult() === "---" ? "var(--text-muted)" : "var(--primary)" }}
              >
                {formatResult()}
              </motion.div>
              <div
                className="rounded-xl p-4 mt-auto"
                style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
              >
                <p className="text-xs font-medium mb-1" style={{ color: "var(--text-muted)" }}>Fórmula usada:</p>
                <p
                  className="font-bold text-sm"
                  style={{ color: "var(--primary)", fontFamily: "var(--font-mono)" }}
                >
                  {formula}
                </p>
              </div>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="color"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl p-7 shadow-xl"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
              Código de Colores de Resistencias
            </h2>
            <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
              Selecciona las 3 bandas de tu resistencia para calcular su valor.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Band 1 */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>Banda 1 (1er dígito)</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {COLOR_BANDS.map((c, i) => (
                    <button key={i} onClick={() => setBand1(i)} title={c.name}
                      className="w-full aspect-square rounded-lg transition-all border-2"
                      style={{ backgroundColor: c.color, borderColor: band1 === i ? "white" : "transparent", transform: band1 === i ? "scale(1.1)" : "scale(1)" }}
                    />
                  ))}
                </div>
                <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
                  {COLOR_BANDS[band1].name} (<span style={{ color: "var(--text)" }}>{band1}</span>)
                </p>
              </div>

              {/* Band 2 */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>Banda 2 (2do dígito)</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {COLOR_BANDS.map((c, i) => (
                    <button key={i} onClick={() => setBand2(i)} title={c.name}
                      className="w-full aspect-square rounded-lg transition-all border-2"
                      style={{ backgroundColor: c.color, borderColor: band2 === i ? "white" : "transparent", transform: band2 === i ? "scale(1.1)" : "scale(1)" }}
                    />
                  ))}
                </div>
                <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
                  {COLOR_BANDS[band2].name} (<span style={{ color: "var(--text)" }}>{band2}</span>)
                </p>
              </div>

              {/* Multiplier */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: "var(--text-muted)" }}>Multiplicador</label>
                <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                  {MULTIPLIERS.map((m, i) => (
                    <button key={i} onClick={() => setMultiplier(i)}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs border transition-all"
                      style={multiplier === i ? {
                        background: "rgba(255,255,255,0.08)",
                        borderColor: "rgba(255,255,255,0.3)",
                        color: "var(--text)",
                      } : {
                        background: "transparent",
                        borderColor: "var(--border)",
                        color: "var(--text-muted)",
                      }}>
                      <span className="w-4 h-4 rounded-sm shrink-0" style={{ backgroundColor: m.color }} />
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Result */}
            <div
              className="mt-8 p-5 rounded-2xl flex items-center justify-between flex-wrap gap-4"
              style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center h-6 gap-0.5">
                  <div className="w-8 h-2 rounded-l" style={{ background: "var(--surface)" }} />
                  <div className="w-4 h-5 rounded" style={{ backgroundColor: COLOR_BANDS[band1].color }} />
                  <div className="w-4 h-5 rounded" style={{ backgroundColor: COLOR_BANDS[band2].color }} />
                  <div className="w-4 h-5 rounded" style={{ backgroundColor: MULTIPLIERS[multiplier].color }} />
                  <div className="w-8 h-2 rounded-r" style={{ background: "var(--surface)" }} />
                </div>
                <span style={{ color: "var(--text-muted)" }} className="text-sm">= </span>
              </div>
              <div
                className="text-3xl font-black"
                style={{ color: "var(--primary)", fontFamily: "var(--font-mono)" }}
              >
                {colorResult()}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
