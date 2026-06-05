"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const nodes = [
  { id: "ohm",          label: "Ley de Ohm",          emoji: "⚡", description: "Fundamento absoluto. Relaciona voltaje, corriente y resistencia.",                href: "/calculadora",                  color: "#00d4aa", locked: false },
  { id: "divisor",      label: "Divisor de Tensión",   emoji: "〰️", description: "Aprende a dividir voltajes usando resistencias en serie.",                       href: "/proyectos/divisor-voltaje",    color: "#3b82f6", locked: false },
  { id: "led-basico",   label: "LED con Arduino",       emoji: "💡", description: "Enciende tu primer LED con Arduino. El punto de partida para todo lo demás.",     href: "/proyectos/encender-led-basico",color: "#f59e0b", locked: false },
  { id: "led-rgb",      label: "LED RGB",               emoji: "🌈", description: "Controla los tres canales de color con señales PWM.",                            href: "/proyectos/led-rgb-arduino",    color: "#a78bfa", locked: false },
  { id: "sensor-ldr",   label: "Sensor LDR",            emoji: "☀️", description: "Lee señales analógicas de un sensor de luz y controla salidas automáticamente.",  href: "/proyectos/sensor-ldr-arduino", color: "#f97316", locked: false },
  { id: "matriz-8x8",   label: "Matriz 8×8",            emoji: "🔲", description: "Domina la multiplexación controlando 64 LEDs con pocos pines.",                   href: "/proyectos/matriz-led-8x8",     color: "#ec4899", locked: false },
  { id: "transistor",   label: "LED con Transistor",    emoji: "🔌", description: "Próximamente: controla altas cargas con señales lógicas.",                         href: "#",                             color: "#8b5cf6", locked: true  },
];

function NodeCard({ node, index }: { node: typeof nodes[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.35, delay: index * 0.06, ease: "easeOut" }}
    >
      <Link
        href={node.href}
        className={`block group ${node.locked ? "pointer-events-none" : ""}`}
        onClick={node.locked ? e => e.preventDefault() : undefined}
      >
        <motion.div
          whileHover={!node.locked ? { y: -3, boxShadow: `0 12px 40px ${node.color}20` } : undefined}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="rounded-2xl p-5 border transition-colors duration-200"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            opacity: node.locked ? 0.55 : 1,
          }}
        >
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
              style={{ background: `${node.color}18`, border: `1px solid ${node.color}30` }}
            >
              {node.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <h3
                  className="font-bold text-lg truncate transition-colors duration-200"
                  style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
                >
                  {node.label}
                </h3>
                {node.locked && (
                  <span
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                    style={{ background: "var(--surface-2)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                  >
                    Próximamente
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {node.description}
              </p>
            </div>
            {!node.locked && (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-transform duration-200 group-hover:translate-x-1"
                style={{ background: `${node.color}20`, color: node.color, border: `1px solid ${node.color}30` }}
              >
                →
              </div>
            )}
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export default function RoadmapPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="text-center mb-14 animate-fade-in-up">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "var(--primary)" }}>
          Plan de Estudio
        </p>
        <h1
          className="text-4xl font-extrabold mb-3"
          style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
        >
          Roadmap de Habilidades
        </h1>
        <p className="max-w-xl mx-auto" style={{ color: "var(--text-muted)" }}>
          Sigue esta ruta de aprendizaje recomendada para dominar la electrónica desde los fundamentos hasta proyectos complejos.
        </p>
      </div>

      {/* Desktop zigzag / Mobile list */}
      <div className="relative max-w-2xl mx-auto">
        {/* Center line (desktop) */}
        <div
          className="hidden md:block absolute top-12 bottom-12 pointer-events-none"
          style={{ left: "50%", transform: "translateX(-50%)", width: "1px" }}
        >
          <svg width="2" height="100%" className="w-full h-full">
            <line
              x1="1" y1="0" x2="1" y2="100%"
              stroke="rgba(0,212,170,0.2)"
              strokeWidth="1"
              strokeDasharray="6 6"
              className="dash-animate"
            />
          </svg>
        </div>

        <div className="space-y-8 md:space-y-10">
          {nodes.map((node, i) => (
            <div key={node.id} className="relative">
              {/* Center dot (desktop) */}
              <div
                className="hidden md:block absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full z-10 shadow-[0_0_8px_rgba(0,212,170,0.5)]"
                style={{ left: "50%", transform: "translate(-50%, -50%)", background: node.locked ? "var(--border)" : node.color }}
              />

              {/* Connector line (desktop) */}
              <div
                className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[calc(50%-20px)] h-px ${i % 2 === 0 ? "right-[calc(50%+20px)]" : "left-[calc(50%+20px)]"}`}
                style={{ background: `linear-gradient(${i % 2 === 0 ? "to left" : "to right"}, transparent, ${node.locked ? "rgba(148,163,184,0.15)" : `${node.color}30`})` }}
              />

              {/* Card */}
              <div className={`md:w-[46%] ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                <NodeCard node={node} index={i} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-xs mt-12" style={{ color: "rgba(148,163,184,0.35)" }}>
        — Más nodos se desbloquean conforme progresa la plataforma. —
      </p>
    </div>
  );
}
