"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, X, Copy, Check, FileDown, Cpu } from "lucide-react";

interface Props {
  components: string[];
  projectTitle: string;
}

const overlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const panel = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 26 } },
  exit: { opacity: 0, scale: 0.94, y: 12, transition: { duration: 0.16 } },
};

export default function ComponentsModal({ components, projectTitle }: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `Componentes para: ${projectTitle}\n\n` + components.map(c => `• ${c}`).join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-all"
        style={{
          background: "var(--surface-2)",
          borderColor: "var(--border)",
          color: "var(--text-muted)",
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,170,0.4)";
          (e.currentTarget as HTMLElement).style.color = "var(--primary)";
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
          (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
        }}
      >
        <Package className="w-3.5 h-3.5" />
        Ver componentes necesarios
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            variants={overlay}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
            onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}
          >
            <motion.div
              key="panel"
              variants={panel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)" }}
                >
                  <Cpu className="w-5 h-5" style={{ color: "var(--primary)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
                    Lista de Componentes
                  </h3>
                  <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{projectTitle}</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg transition-colors w-7 h-7 flex items-center justify-center"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "var(--surface-2)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Component list */}
              <div className="px-6 py-4 space-y-2 max-h-72 overflow-y-auto">
                {components.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}
                  >
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "rgba(0,212,170,0.15)", border: "1px solid rgba(0,212,170,0.3)" }}
                    >
                      <Check className="w-3 h-3" style={{ color: "var(--primary)" }} />
                    </div>
                    <span className="text-sm" style={{ color: "var(--text)" }}>{c}</span>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t" style={{ borderColor: "var(--border)" }}>
                <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
                  {components.length} componentes · Disponibles en tiendas de electrónica
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleCopy}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all"
                    style={{ background: "var(--primary)", color: "#0a0e1a" }}
                  >
                    {copied ? <><Check className="w-4 h-4" /> Copiado ✓</> : <><Copy className="w-4 h-4" /> Copiar lista</>}
                  </button>
                  <button
                    onClick={() => alert("Descarga PDF disponible en la versión completa de ElectroLearn.")}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all border"
                    style={{ background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--text-muted)" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.2)"; (e.currentTarget as HTMLElement).style.color = "var(--text)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}
                  >
                    <FileDown className="w-4 h-4" />
                    PDF
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
