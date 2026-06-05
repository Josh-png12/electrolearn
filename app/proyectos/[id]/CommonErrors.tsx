"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, ChevronDown, Lightbulb } from "lucide-react";

interface Props {
  errors: string[];
}

export default function CommonErrors({ errors }: Props) {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setOpenItems(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  return (
    <section className="mt-8">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-5 h-5" style={{ color: "var(--danger)" }} />
        <h2
          className="text-xl font-bold"
          style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
        >
          Errores frecuentes — aprende de ellos
        </h2>
      </div>

      <div className="space-y-2">
        {errors.map((error, i) => {
          const parts = error.split(" — ");
          const title = parts[0];
          const tip = parts.length > 1 ? parts.slice(1).join(" — ") : null;
          const isOpen = openItems.has(i);

          return (
            <div
              key={i}
              className="rounded-xl overflow-hidden border-l-[3px] border-r border-t border-b transition-all duration-200"
              style={{
                borderLeftColor: "var(--danger)",
                borderRightColor: "var(--border)",
                borderTopColor: "var(--border)",
                borderBottomColor: "var(--border)",
                background: "var(--surface)",
              }}
            >
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors"
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = "var(--surface-2)")}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "transparent")}
              >
                <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: "var(--danger)", opacity: 0.7 }} />
                <span className="flex-1 text-sm font-medium leading-relaxed" style={{ color: "var(--text)" }}>
                  {title}
                </span>
                {tip && (
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
                  </motion.div>
                )}
              </button>

              <AnimatePresence>
                {tip && isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4">
                      <div
                        className="ml-7 flex items-start gap-2 rounded-lg p-3"
                        style={{ background: "rgba(0,212,170,0.06)", border: "1px solid rgba(0,212,170,0.15)" }}
                      >
                        <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--primary)" }} />
                        <p className="text-sm leading-relaxed" style={{ color: "var(--primary)" }}>
                          {tip}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
