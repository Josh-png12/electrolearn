"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, FileText } from "lucide-react";

const components = [
  { emoji: "🟦", name: "Arduino Uno",       shortDesc: "Microcontrolador basado en ATmega328P",              purpose: "Control y programación de circuitos. 14 pines digitales, 6 analógicos, 32KB flash.",      projects: ["LED Parpadeante", "Sensor LDR", "LED RGB", "Matriz 8x8"], color: "#3b82f6" },
  { emoji: "💡", name: "LED",               shortDesc: "Diodo emisor de luz, múltiples colores",              purpose: "Indicación visual de estados y señalización en circuitos.",                             projects: ["LED con Resistencia", "LED Parpadeante", "Encender LED"], color: "#f59e0b" },
  { emoji: "🔋", name: "Resistencia",       shortDesc: "Componente pasivo que limita la corriente",           purpose: "Proteger LEDs, crear divisores de voltaje y ajustar niveles de señal.",                  projects: ["Todos los proyectos"], color: "#94a3b8" },
  { emoji: "☀️", name: "LDR",               shortDesc: "Light Dependent Resistor",                           purpose: "Detectar luz ambiental. Su resistencia baja con más luz.",                               projects: ["Sensor de Luz con LDR"], color: "#f97316" },
  { emoji: "🌈", name: "LED RGB",           shortDesc: "LED con chips rojo, verde y azul",                   purpose: "Mezclar cualquier color con PWM independiente por canal.",                               projects: ["LED RGB con Arduino"], color: "#a78bfa" },
  { emoji: "⚡", name: "Capacitor",         shortDesc: "Almacena energía en campo eléctrico",                 purpose: "Filtrar ruido en fuentes de alimentación y temporización.",                             projects: ["Próximamente"], color: "#06b6d4" },
  { emoji: "🔌", name: "Transistor NPN",    shortDesc: "Semiconductor de tres terminales",                    purpose: "Interruptor electrónico o amplificador. Controlado por corriente de base.",              projects: ["Próximamente"], color: "#10b981" },
  { emoji: "🔊", name: "Buzzer",            shortDesc: "Transductor eléctrico→sonido",                       purpose: "Alertas sonoras y melodías simples en proyectos interactivos.",                         projects: ["Próximamente"], color: "#ef4444" },
  { emoji: "⚙️", name: "Servo Motor",      shortDesc: "Motor de posición angular precisa (0°–180°)",        purpose: "Controlar brazos mecánicos con señales PWM.",                                          projects: ["Próximamente"], color: "#8b5cf6" },
  { emoji: "📡", name: "Sensor HC-SR04",   shortDesc: "Sensor ultrasónico de distancia",                     purpose: "Medir distancias 2–400 cm con pulsos de ultrasonido.",                                 projects: ["Próximamente"], color: "#00d4aa" },
  { emoji: "🖥️", name: "LCD 16×2",        shortDesc: "Pantalla de cristal líquido 16×2",                   purpose: "Mostrar texto y valores de sensores directamente en el hardware.",                       projects: ["Próximamente"], color: "#3b82f6" },
  { emoji: "🎛️", name: "Potenciómetro",   shortDesc: "Resistencia variable de tres terminales",              purpose: "Entrada analógica ajustable. Divisor de voltaje variable.",                             projects: ["Lector de Potenciómetro"], color: "#f59e0b" },
];

export default function ComponentsPage() {
  const [search, setSearch] = useState("");

  const filtered = components.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
    c.purpose.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl animate-fade-in-up">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "var(--primary)" }}>
          Catálogo
        </p>
        <h1
          className="text-4xl font-extrabold mb-3"
          style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
        >
          Componentes Electrónicos
        </h1>
        <p className="max-w-xl" style={{ color: "var(--text-muted)" }}>
          Todos los componentes usados en los proyectos de ElectroLearn. Referencia rápida con propósito y proyectos asociados.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-muted)" }} />
        <input
          type="text"
          placeholder="Buscar componente..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            color: "var(--text)",
          }}
        />
      </div>

      <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>
        Mostrando {filtered.length} de {components.length} componentes
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-16" style={{ color: "var(--text-muted)" }}>
            Sin resultados para &ldquo;{search}&rdquo;
          </div>
        ) : (
          filtered.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="flex flex-col rounded-2xl border overflow-hidden transition-all duration-200 group"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              whileHover={{ y: -2, boxShadow: `0 8px 30px ${c.color}15` }}
            >
              {/* Top accent */}
              <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${c.color}90, transparent)` }} />

              <div className="p-5 flex flex-col flex-1 gap-3">
                {/* Emoji + name */}
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                    style={{ background: `${c.color}15`, border: `1px solid ${c.color}25` }}
                  >
                    {c.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-bold text-base leading-tight"
                      style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
                    >
                      {c.name}
                    </h3>
                    <p className="text-xs mt-0.5 line-clamp-1" style={{ color: "var(--text-muted)" }}>
                      {c.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Purpose */}
                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-muted)" }}>
                  {c.purpose}
                </p>

                {/* Projects */}
                <div className="flex flex-wrap gap-1.5">
                  {c.projects.map((p, pi) => (
                    <span
                      key={pi}
                      className="text-xs px-2 py-0.5 rounded-full border"
                      style={{
                        background: `${c.color}10`,
                        borderColor: `${c.color}25`,
                        color: c.color,
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>

                {/* Datasheet button */}
                <button
                  onClick={() => alert(`Datasheet de ${c.name}: disponible en la versión completa.`)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border self-start transition-all"
                  style={{ background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--text-muted)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${c.color}40`; (e.currentTarget as HTMLElement).style.color = c.color; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Datasheet
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      <p className="text-center text-xs mt-10" style={{ color: "rgba(148,163,184,0.35)" }}>
        — Catálogo en expansión. Más componentes en cada versión. —
      </p>
    </div>
  );
}
