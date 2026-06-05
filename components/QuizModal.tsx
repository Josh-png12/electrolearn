"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, XCircle, Trophy } from "lucide-react";
import { quizData, type QuizQuestion } from "@/lib/quiz-data";
import { usePoints } from "@/hooks/usePoints";

interface Props {
  projectId: string;
  onClose: () => void;
  onComplete?: (passed: boolean, pointsEarned: number) => void;
}

const overlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit:   { opacity: 0 },
};
const panel = {
  hidden:  { opacity: 0, scale: 0.92, y: 24 },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { type: "spring" as const, stiffness: 320, damping: 28 } },
  exit:    { opacity: 0, scale: 0.92, y: 16, transition: { duration: 0.18 } },
};

export default function QuizModal({ projectId, onClose, onComplete }: Props) {
  const questions: QuizQuestion[] = quizData[projectId] ?? [];
  const { addPoints } = usePoints();

  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [phase, setPhase] = useState<"quiz" | "result">("quiz");

  if (questions.length === 0) {
    onClose();
    return null;
  }

  const q = questions[current];
  const totalQ = questions.length;

  function handleSelect(idx: number) {
    if (selected !== null) return;
    setSelected(idx);
  }

  function handleNext() {
    if (selected === null) return;
    const correct = selected === q.correct;
    const newAnswers = [...answers, correct];

    if (current + 1 < totalQ) {
      setAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
    } else {
      setAnswers(newAnswers);
      const passed = newAnswers.filter(Boolean).length >= 2;
      const pts = passed ? 50 : 10;
      addPoints(pts);
      setPhase("result");
      onComplete?.(passed, pts);
    }
  }

  const correctCount = answers.filter(Boolean).length + (selected === q.correct ? 1 : 0);
  const passed = phase === "result" && answers.filter(Boolean).length >= 2;

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        variants={overlay}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          key="panel"
          variants={panel}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-full max-w-lg rounded-2xl border overflow-hidden"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5" style={{ color: "var(--accent-amber)" }} />
              <span className="font-bold text-sm" style={{ fontFamily: "var(--font-display)" }}>
                Quiz de Conocimiento
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
              style={{ color: "var(--text-muted)" }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {phase === "quiz" ? (
            <div className="p-6">
              {/* Progress dots */}
              <div className="flex gap-2 mb-6">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className="h-1.5 flex-1 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: i < current
                        ? (answers[i] ? "var(--primary)" : "var(--danger)")
                        : i === current
                          ? "var(--primary)"
                          : "var(--border)",
                      opacity: i === current ? 1 : 0.7,
                    }}
                  />
                ))}
              </div>

              {/* Question */}
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--text-muted)" }}>
                Pregunta {current + 1} de {totalQ}
              </p>
              <h3
                className="text-lg font-bold mb-6 leading-snug"
                style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
              >
                {q.q}
              </h3>

              {/* Options */}
              <div className="space-y-2.5 mb-6">
                {q.options.map((opt, i) => {
                  const isSelected = selected === i;
                  const isCorrect = i === q.correct;
                  const revealed = selected !== null;

                  let bg = "var(--surface-2)";
                  let border = "var(--border)";
                  let textColor = "var(--text)";

                  if (revealed) {
                    if (isCorrect) { bg = "rgba(0,212,170,0.1)"; border = "rgba(0,212,170,0.6)"; textColor = "var(--primary)"; }
                    else if (isSelected && !isCorrect) { bg = "rgba(239,68,68,0.1)"; border = "rgba(239,68,68,0.5)"; textColor = "var(--danger)"; }
                  } else if (isSelected) {
                    bg = "rgba(0,212,170,0.08)";
                    border = "rgba(0,212,170,0.4)";
                  }

                  return (
                    <motion.button
                      key={i}
                      whileTap={{ scale: revealed ? 1 : 0.98 }}
                      onClick={() => handleSelect(i)}
                      className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium border transition-all cursor-pointer"
                      style={{ background: bg, borderColor: border, color: textColor }}
                      disabled={revealed}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="w-6 h-6 rounded-full border flex items-center justify-center text-xs shrink-0 font-bold"
                          style={{ borderColor: border, color: textColor }}
                        >
                          {String.fromCharCode(65 + i)}
                        </span>
                        {opt}
                        {revealed && isCorrect && <CheckCircle2 className="w-4 h-4 ml-auto shrink-0" />}
                        {revealed && isSelected && !isCorrect && <XCircle className="w-4 h-4 ml-auto shrink-0" />}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleNext}
                disabled={selected === null}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all"
                style={{
                  backgroundColor: selected !== null ? "var(--primary)" : "var(--surface-2)",
                  color: selected !== null ? "#0a0e1a" : "var(--text-muted)",
                  cursor: selected !== null ? "pointer" : "not-allowed",
                }}
              >
                {current + 1 < totalQ ? "Siguiente →" : "Ver resultado"}
              </motion.button>
            </div>
          ) : (
            <div className="p-6 text-center">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.1 }}
                className="text-6xl mb-4"
              >
                {passed ? "🏆" : "📚"}
              </motion.div>
              <h3
                className="text-2xl font-extrabold mb-2"
                style={{ color: passed ? "var(--primary)" : "var(--text)", fontFamily: "var(--font-display)" }}
              >
                {passed ? "¡Excelente trabajo!" : "¡Sigue practicando!"}
              </h3>
              <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>
                Respondiste {answers.filter(Boolean).length} de {totalQ} correctamente
              </p>
              <p className="text-xs mb-8" style={{ color: "var(--text-muted)" }}>
                {passed ? "+50 puntos ganados 🎉" : "+10 puntos por intentarlo"}
              </p>

              {/* Score bars */}
              <div className="flex justify-center gap-3 mb-8">
                {answers.map((ok, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      backgroundColor: ok ? "rgba(0,212,170,0.15)" : "rgba(239,68,68,0.1)",
                      border: `2px solid ${ok ? "var(--primary)" : "var(--danger)"}`,
                      color: ok ? "var(--primary)" : "var(--danger)",
                    }}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl font-bold text-sm transition-all"
                style={{ backgroundColor: "var(--primary)", color: "#0a0e1a" }}
              >
                Cerrar
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
