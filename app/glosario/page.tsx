"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
  Fundamentos:      { bg: "rgba(59,130,246,0.1)",  border: "rgba(59,130,246,0.25)", text: "#60a5fa" },
  Componentes:      { bg: "rgba(0,212,170,0.1)",   border: "rgba(0,212,170,0.25)",  text: "#00d4aa" },
  Técnicas:         { bg: "rgba(139,92,246,0.1)",  border: "rgba(139,92,246,0.25)", text: "#a78bfa" },
  Herramientas:     { bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.25)", text: "#f59e0b" },
  Microcontroladores:{ bg: "rgba(6,182,212,0.1)", border: "rgba(6,182,212,0.25)",  text: "#22d3ee" },
};

const terms = [
  { term: "Ánodo",        definition: "Terminal positivo (+) de un LED o diodo. En un LED, corresponde al pin más largo.", category: "Componentes", projects: ["LED con Resistencia", "Encender LED"] },
  { term: "Arduino",      definition: "Plataforma de microcontrolador open source basada en ATmega328P. 14 pines digitales, 6 analógicos, 32KB flash.", category: "Microcontroladores", projects: ["LED Parpadeante", "Sensor LDR", "LED RGB", "Matriz 8x8"] },
  { term: "Breadboard",   definition: "Tablero de pruebas sin soldadura. Permite conectar componentes temporalmente para prototipar circuitos.", category: "Herramientas", projects: ["Todos los proyectos"] },
  { term: "Cátodo",       definition: "Terminal negativo (−) de un LED o diodo. Corresponde al pin más corto.", category: "Componentes", projects: ["LED con Resistencia"] },
  { term: "Circuito",     definition: "Trayecto cerrado por donde fluye corriente. Sin cerrarse, no hay flujo.", category: "Fundamentos", projects: ["Todos los proyectos"] },
  { term: "Corriente",    definition: "Flujo de electrones en Amperios (A). I = V ÷ R (Ley de Ohm).", category: "Fundamentos", projects: ["LED con Resistencia", "Divisor de Voltaje"] },
  { term: "GND",          definition: "Ground (tierra eléctrica). Referencia de 0 voltios. Punto de retorno de la corriente.", category: "Fundamentos", projects: ["Todos los proyectos"] },
  { term: "LED",          definition: "Light Emitting Diode. Emite luz cuando la corriente lo atraviesa del ánodo al cátodo.", category: "Componentes", projects: ["LED con Resistencia", "LED Parpadeante", "LED RGB"] },
  { term: "Multiplexación",definition: "Controlar múltiples salidas con pocos pines. En matrices LED se activan filas/columnas alternadamente.", category: "Técnicas", projects: ["Matriz LED 8x8"] },
  { term: "Ohm",          definition: "Unidad de resistencia eléctrica (Ω). Ley de Ohm: V = I × R.", category: "Fundamentos", projects: ["LED con Resistencia", "Divisor de Voltaje"] },
  { term: "PLC",          definition: "Programmable Logic Controller. Computadora industrial para automatización. Más robusto que Arduino en entornos industriales.", category: "Microcontroladores", projects: [] },
  { term: "PWM",          definition: "Pulse Width Modulation. Simula señales analógicas con pines digitales variando el ciclo de trabajo.", category: "Técnicas", projects: ["Sensor LDR", "LED RGB", "Matriz 8x8"] },
  { term: "Resistencia",  definition: "Componente que limita el flujo de corriente. Se mide en Ohmios (Ω). Esencial para proteger LEDs.", category: "Componentes", projects: ["Todos los proyectos"] },
  { term: "Sensor",       definition: "Detecta cambios físicos (luz, temperatura, distancia) y los convierte en señales eléctricas.", category: "Componentes", projects: ["Sensor LDR", "HC-SR04"] },
  { term: "Voltaje",      definition: "Diferencia de potencial entre dos puntos, en Voltios (V). La 'presión' que impulsa los electrones.", category: "Fundamentos", projects: ["Divisor de Voltaje", "Todos"] },
];

export default function GlosarioPage() {
  const [search, setSearch] = useState("");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const letterRefs = useRef<Record<string, HTMLElement | null>>({});

  const filtered = terms.filter(t =>
    t.term.toLowerCase().includes(search.toLowerCase()) ||
    t.definition.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  const grouped: Record<string, typeof terms> = {};
  for (const t of filtered) {
    const letter = t.term[0].toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(t);
  }
  const sortedLetters = Object.keys(grouped).sort();

  const scrollToLetter = (letter: string) => {
    setActiveLetter(letter);
    letterRefs.current[letter]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl animate-fade-in-up">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "var(--primary)" }}>
          Referencia
        </p>
        <h1
          className="text-4xl font-extrabold mb-3"
          style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
        >
          Glosario de Electrónica
        </h1>
        <p className="max-w-xl" style={{ color: "var(--text-muted)" }}>
          Términos clave ordenados de la A a la Z. Tu diccionario técnico de referencia rápida.
        </p>
      </div>

      {/* Search + letter tabs */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
          <input
            type="text"
            placeholder="Buscar término..."
            value={search}
            onChange={e => { setSearch(e.target.value); setActiveLetter(null); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none"
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }}
          />
        </div>

        {/* Letter tabs — scrollable */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 flex-1 min-w-0">
          {sortedLetters.map(letter => (
            <button
              key={letter}
              onClick={() => scrollToLetter(letter)}
              className="px-2.5 py-1 rounded-lg text-xs font-bold shrink-0 transition-all"
              style={activeLetter === letter ? {
                background: "rgba(0,212,170,0.15)",
                border: "1px solid rgba(0,212,170,0.4)",
                color: "var(--primary)",
              } : {
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs mb-8" style={{ color: "var(--text-muted)" }}>
        {filtered.length} término{filtered.length !== 1 ? "s" : ""}
        {search ? ` para "${search}"` : " en el glosario"}
      </p>

      {/* 2-col grid of terms */}
      {filtered.length === 0 ? (
        <div className="text-center py-16" style={{ color: "var(--text-muted)" }}>
          Sin resultados para &ldquo;{search}&rdquo;
        </div>
      ) : (
        <div className="space-y-10">
          {sortedLetters.map(letter => (
            <div
              key={letter}
              ref={el => { letterRefs.current[letter] = el; }}
            >
              {/* Letter heading */}
              <div className="flex items-center gap-4 mb-4">
                <h2
                  className="text-3xl font-extrabold"
                  style={{ color: "rgba(0,212,170,0.4)", fontFamily: "var(--font-display)" }}
                >
                  {letter}
                </h2>
                <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
              </div>

              {/* 2-col grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {grouped[letter].map((t, i) => {
                  const cat = categoryColors[t.category] ?? categoryColors["Fundamentos"];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-2xl p-5 border transition-all duration-200 flex flex-col gap-3"
                      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                      whileHover={{ borderColor: "rgba(0,212,170,0.2)" }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className="text-lg font-extrabold leading-tight"
                          style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
                        >
                          {t.term}
                        </h3>
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full border shrink-0"
                          style={{ background: cat.bg, borderColor: cat.border, color: cat.text }}
                        >
                          {t.category}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                        {t.definition}
                      </p>

                      {t.projects.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 items-center">
                          <span className="text-xs mr-1" style={{ color: "rgba(148,163,184,0.5)" }}>Proyectos:</span>
                          {t.projects.map((p, pi) => (
                            <span
                              key={pi}
                              className="text-xs px-2 py-0.5 rounded-full border"
                              style={{ background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--text-muted)" }}
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-center text-xs mt-12" style={{ color: "rgba(148,163,184,0.35)" }}>
        — Glosario en crecimiento. Se añadirán más términos con cada módulo. —
      </p>
    </div>
  );
}
