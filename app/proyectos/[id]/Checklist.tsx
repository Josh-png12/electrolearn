"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, RotateCcw, StickyNote, ChevronDown, Play } from "lucide-react";
import { useNotes } from "@/hooks/useNotes";
import QuizModal from "@/components/QuizModal";

const loadConfetti = () => import("canvas-confetti").then(m => m.default);

interface StepData {
  checked: boolean;
  checkedAt?: number;
}

interface ChecklistStorage {
  steps: Record<number, StepData>;
  startedAt?: number;
  completedAt?: number;
  quizDone?: boolean;
}

interface ChecklistProps {
  projectId: string;
  steps: string[];
  concepts?: string[];
  videoUrl?: string;
}

export default function Checklist({ projectId, steps, concepts, videoUrl }: ChecklistProps) {
  const [data, setData] = useState<ChecklistStorage>({ steps: {} });
  const [mounted, setMounted] = useState(false);
  const [flashIndex, setFlashIndex] = useState<number | null>(null);
  const [editingNote, setEditingNote] = useState<number | null>(null);
  const [confettiFired, setConfettiFired] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [videoExpanded, setVideoExpanded] = useState(false);

  const { getNote, setNote } = useNotes(projectId);
  const storageKey = `checklist-v3-${projectId}`;

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as ChecklistStorage;
        setData(parsed);
        if (parsed.completedAt) setConfettiFired(true);
      }
    } catch { /* ignore */ }
  }, [storageKey]);

  const save = useCallback((next: ChecklistStorage) => {
    setData(next);
    if (typeof window !== "undefined") {
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* ignore */ }
    }
  }, [storageKey]);

  const toggleCheck = (index: number) => {
    const stepData = data.steps[index];
    const isChecked = stepData?.checked ?? false;
    const now = Date.now();

    const newSteps = {
      ...data.steps,
      [index]: { checked: !isChecked, checkedAt: !isChecked ? now : undefined },
    };

    const anyChecked = Object.values(newSteps).some(s => s.checked);
    const allChecked = steps.every((_, i) => newSteps[i]?.checked);

    const next: ChecklistStorage = {
      ...data,
      steps: newSteps,
      startedAt: anyChecked ? (data.startedAt ?? now) : undefined,
      completedAt: allChecked ? (data.completedAt ?? now) : undefined,
    };
    save(next);

    if (!isChecked) {
      setFlashIndex(index);
      setTimeout(() => setFlashIndex(null), 600);
    }

    if (allChecked && !confettiFired) {
      setConfettiFired(true);
      loadConfetti().then(confetti => {
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ["#00d4aa", "#3b82f6", "#f59e0b", "#a78bfa"] });
        setTimeout(() => confetti({ particleCount: 60, spread: 120, origin: { y: 0.7 }, angle: 60 }), 300);
        setTimeout(() => confetti({ particleCount: 60, spread: 120, origin: { y: 0.7 }, angle: 120 }), 400);
      });
      if (!data.quizDone) {
        setTimeout(() => setShowQuiz(true), 2000);
      }
    }

    if (isChecked) {
      setConfettiFired(false);
    }
  };

  const completedCount = steps.filter((_, i) => data.steps[i]?.checked).length;
  const progress = steps.length > 0 ? (completedCount / steps.length) * 100 : 0;
  const allComplete = completedCount === steps.length;

  if (!mounted) {
    return (
      <div className="space-y-3 animate-pulse">
        {steps.map((_, i) => (
          <div key={i} className="h-14 rounded-xl" style={{ background: "var(--surface-2)", animationDelay: `${i * 60}ms` }} />
        ))}
      </div>
    );
  }

  return (
    <>
      {showQuiz && (
        <QuizModal
          projectId={projectId}
          onClose={() => setShowQuiz(false)}
          onComplete={(passed, pts) => {
            save({ ...data, quizDone: true });
            console.log("Quiz complete:", passed, pts);
          }}
        />
      )}

      <div className="space-y-5">
        {/* Video del Profesor */}
        {videoUrl && (
          <div
            className="rounded-xl border overflow-hidden"
            style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
          >
            <button
              onClick={() => setVideoExpanded(v => !v)}
              className="w-full flex items-center gap-3 px-4 py-3 transition-colors text-sm font-medium"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              <Play className="w-4 h-4 shrink-0" style={{ color: "var(--danger)" }} />
              <span className="flex-1 text-left" style={{ fontFamily: "var(--font-display)" }}>
                Video del Profesor
              </span>
              <ChevronDown
                className="w-4 h-4 transition-transform duration-200"
                style={{ transform: videoExpanded ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>
            <AnimatePresence>
              {videoExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="aspect-video">
                    <iframe
                      src={videoUrl}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                      title="Video del Profesor"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Progress Header */}
        <div
          className="rounded-2xl p-4 border space-y-3"
          style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
        >
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold" style={{ color: "var(--text-muted)" }}>
              Progreso del laboratorio
            </span>
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{
                background: allComplete ? "rgba(0,212,170,0.15)" : "var(--surface)",
                color: allComplete ? "var(--primary)" : "var(--text-muted)",
                border: `1px solid ${allComplete ? "rgba(0,212,170,0.3)" : "var(--border)"}`,
              }}
            >
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 w-full rounded-full overflow-hidden relative" style={{ background: "rgba(255,255,255,0.06)" }}>
            <motion.div
              className="h-full rounded-full relative overflow-hidden"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ background: "linear-gradient(90deg, var(--primary), var(--secondary))" }}
            />
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            {completedCount} de {steps.length} pasos completados
          </p>
        </div>

        {/* Steps */}
        <ul className="space-y-2">
          {steps.map((step, index) => {
            const isChecked = data.steps[index]?.checked ?? false;
            const note = getNote(index);
            const hasNote = note.trim().length > 0;
            const isEditing = editingNote === index;
            const isFlashing = flashIndex === index;

            return (
              <motion.li
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.25 }}
                className={`group rounded-xl border overflow-hidden transition-all duration-200 ${isFlashing ? "animate-highlight" : ""}`}
                style={{
                  background: isChecked ? "rgba(0,212,170,0.04)" : "var(--surface-2)",
                  borderColor: isChecked ? "rgba(0,212,170,0.2)" : "var(--border)",
                }}
                whileHover={!isChecked ? { y: -1 } : undefined}
              >
                <div
                  className="flex items-start gap-3 p-4 cursor-pointer"
                  onClick={() => toggleCheck(index)}
                >
                  <div className="mt-0.5 shrink-0">
                    {isChecked ? (
                      <motion.div
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{
                          background: "var(--primary)",
                          boxShadow: "0 0 12px rgba(0,212,170,0.4)",
                        }}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" style={{ color: "#0a0e1a" }} />
                      </motion.div>
                    ) : (
                      <div
                        className="w-6 h-6 rounded-full border-2 transition-colors duration-200 group-hover:border-[var(--primary)]"
                        style={{ borderColor: "var(--border)" }}
                      />
                    )}
                  </div>

                  <span
                    className="flex-1 text-sm leading-relaxed transition-all duration-300"
                    style={{
                      color: isChecked ? "var(--text-muted)" : "var(--text)",
                      textDecoration: isChecked ? "line-through" : "none",
                      opacity: isChecked ? 0.6 : 1,
                    }}
                  >
                    {step}
                  </span>

                  {hasNote && !isEditing && (
                    <StickyNote className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--accent-amber)", opacity: 0.7 }} />
                  )}
                  {isChecked && (
                    <button
                      onClick={e => { e.stopPropagation(); toggleCheck(index); }}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded-lg transition-all shrink-0"
                      style={{ color: "var(--text-muted)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                      onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                      title="Desmarcar paso"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Note input */}
                <div className="px-4 pb-3">
                  {isEditing ? (
                    <textarea
                      autoFocus
                      placeholder="Añade una nota para este paso…"
                      value={note}
                      onChange={e => { e.stopPropagation(); setNote(index, e.target.value); }}
                      onBlur={() => setEditingNote(null)}
                      onClick={e => e.stopPropagation()}
                      rows={2}
                      className="w-full text-xs rounded-lg px-3 py-2 outline-none resize-none"
                      style={{
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        color: "var(--text)",
                        fontFamily: "var(--font-body)",
                      }}
                    />
                  ) : (
                    <button
                      onClick={e => { e.stopPropagation(); setEditingNote(index); }}
                      className="text-xs flex items-center gap-1 transition-colors"
                      style={{ color: hasNote ? "var(--accent-amber)" : "var(--text-muted)" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                      onMouseLeave={e => (e.currentTarget.style.color = hasNote ? "var(--accent-amber)" : "var(--text-muted)")}
                    >
                      <StickyNote className="w-3 h-3" />
                      {hasNote ? <span className="italic truncate max-w-[200px]">{note}</span> : "Añadir nota…"}
                    </button>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Completion Banner */}
        <AnimatePresence>
          {allComplete && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="text-center py-5 px-6 rounded-2xl border"
              style={{
                background: "rgba(0,212,170,0.08)",
                borderColor: "rgba(0,212,170,0.3)",
              }}
            >
              <p className="font-extrabold text-lg mb-1" style={{ color: "var(--primary)", fontFamily: "var(--font-display)" }}>
                ¡Laboratorio completado! 🎉
              </p>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                Has dominado este proyecto.{" "}
                <button
                  onClick={() => setShowQuiz(true)}
                  className="underline decoration-dotted transition-colors"
                  style={{ color: "var(--primary)" }}
                >
                  Hacer el quiz →
                </button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ¿Qué Aprendiste? */}
        <AnimatePresence>
          {allComplete && concepts && concepts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 22 }}
              className="rounded-2xl p-5 border"
              style={{ background: "var(--surface-2)", borderColor: "rgba(59,130,246,0.2)" }}
            >
              <h3
                className="text-sm font-bold mb-3 flex items-center gap-2"
                style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
              >
                🧠 Conceptos que dominaste
              </h3>
              <div className="flex flex-wrap gap-2">
                {concepts.map((concept, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.06 }}
                    className="px-3 py-1 text-xs font-medium rounded-full border"
                    style={{
                      background: i % 2 === 0 ? "rgba(59,130,246,0.1)" : "rgba(0,212,170,0.1)",
                      borderColor: i % 2 === 0 ? "rgba(59,130,246,0.25)" : "rgba(0,212,170,0.25)",
                      color: i % 2 === 0 ? "#60a5fa" : "var(--primary)",
                    }}
                  >
                    {concept}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
