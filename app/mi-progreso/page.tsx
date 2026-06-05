"use client";

import { useEffect, useState } from "react";
import { mockData } from "@/lib/mock-data";
import { Trophy, Clock, Download, Share2, Star, Zap, Target } from "lucide-react";

interface ProjectProgress {
  projectId: string;
  title: string;
  subjectName: string;
  totalSteps: number;
  completedSteps: number;
  percentage: number;
  lastActivity?: string;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  earned: boolean;
}

export default function MiProgresoPage() {
  const [projects, setProjects] = useState<ProjectProgress[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [mounted, setMounted] = useState(false);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    setMounted(true);
    const allProjects: ProjectProgress[] = [];

    // Collect progress from localStorage for each project
    for (const subject of mockData) {
      for (const project of subject.projects) {
        const key = `checklist-v3-${project.id}`;
        let completed = 0;
        let lastActivity: string | undefined;
        try {
          const saved = localStorage.getItem(key);
          if (saved) {
            const data = JSON.parse(saved);
            completed = Object.values(data.steps as Record<string, { checked: boolean }>)
              .filter((s) => s?.checked).length;
            if (data.startedAt) {
              lastActivity = new Date(data.startedAt).toLocaleDateString("es-MX", {
                day: "2-digit", month: "short", year: "numeric",
              });
            }
          }
        } catch { /* ignore */ }

        allProjects.push({
          projectId: project.id,
          title: project.title,
          subjectName: subject.name,
          totalSteps: project.steps.length,
          completedSteps: completed,
          percentage: project.steps.length > 0 ? Math.round((completed / project.steps.length) * 100) : 0,
          lastActivity,
        });
      }
    }
    setProjects(allProjects);

    // Compute badges
    const completedProjects = allProjects.filter(p => p.percentage === 100).length;
    setBadges([
      {
        id: "first-led",
        name: "Primer LED",
        description: "Completa tu primer proyecto",
        emoji: "💡",
        earned: completedProjects >= 1,
      },
      {
        id: "explorer",
        name: "Explorador",
        description: "Completa 2 proyectos",
        emoji: "🔭",
        earned: completedProjects >= 2,
      },
      {
        id: "engineer",
        name: "Ingeniero Jr.",
        description: "Completa todos los proyectos",
        emoji: "⚡",
        earned: completedProjects >= allProjects.length && allProjects.length > 0,
      },
    ]);
  }, []);

  const totalCompleted = projects.filter(p => p.percentage === 100).length;
  const globalProgress = projects.length > 0
    ? Math.round(projects.reduce((acc, p) => acc + p.percentage, 0) / projects.length)
    : 0;

  const handleShare = () => {
    const text = `¡Estoy aprendiendo electrónica en ElectroLearn! He completado ${totalCompleted} de ${projects.length} proyectos (${globalProgress}% de progreso). 🔌⚡`;
    navigator.clipboard.writeText(text).then(() => {
      setSharing(true);
      setTimeout(() => setSharing(false), 2000);
    });
  };

  const handlePDF = async () => {
    const { default: jsPDF } = await import("jspdf");
    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text("ElectroLearn – Mi Progreso", 20, 20);

    doc.setFontSize(12);
    doc.text(`Progreso global: ${globalProgress}%`, 20, 35);
    doc.text(`Proyectos completados: ${totalCompleted} / ${projects.length}`, 20, 45);
    doc.text(`Fecha de reporte: ${new Date().toLocaleDateString("es-MX")}`, 20, 55);

    let y = 70;
    doc.setFontSize(14);
    doc.text("Detalle por proyecto:", 20, y);
    y += 10;

    doc.setFontSize(11);
    for (const p of projects) {
      doc.text(`• ${p.title} (${p.subjectName}) — ${p.percentage}% (${p.completedSteps}/${p.totalSteps} pasos)`, 20, y);
      y += 8;
      if (y > 270) { doc.addPage(); y = 20; }
    }

    doc.save("mi-progreso-electrolearn.pdf");
  };

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 max-w-4xl py-12 space-y-6 animate-pulse">
        {[1, 2, 3].map(i => <div key={i} className="h-24 bg-slate-800 rounded-2xl" />)}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-4xl py-12 space-y-10 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-[var(--text)] flex items-center gap-3" style={{ fontFamily: "var(--font-display, sans-serif)" }}>
            <Trophy className="w-9 h-9 text-yellow-400" /> Mi Progreso
          </h1>
          <p className="text-[var(--text-muted)] mt-1">Tu historial de aprendizaje en ElectroLearn.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-all"
          >
            <Share2 className="w-4 h-4" />
            {sharing ? "¡Copiado!" : "Compartir"}
          </button>
          <button
            onClick={handlePDF}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-sm font-bold text-white transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          >
            <Download className="w-4 h-4" />
            Descargar PDF
          </button>
        </div>
      </div>

      {/* Global Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: <Target className="w-5 h-5 text-emerald-400" />, label: "Progreso global", value: `${globalProgress}%` },
          { icon: <Star className="w-5 h-5 text-yellow-400" />, label: "Proyectos completos", value: `${totalCompleted}/${projects.length}` },
          { icon: <Zap className="w-5 h-5 text-blue-400" />, label: "Insignias obtenidas", value: `${badges.filter(b => b.earned).length}/${badges.length}` },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--surface-2)] flex items-center justify-center">
              {stat.icon}
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[var(--text)]">{stat.value}</p>
              <p className="text-xs text-[var(--text-muted)]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Global Progress Bar */}
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3">
        <div className="flex justify-between text-sm font-semibold">
          <span className="text-[var(--text)]">Progreso total de la plataforma</span>
          <span className="text-emerald-400">{globalProgress}%</span>
        </div>
        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{ width: `${globalProgress}%`, background: "linear-gradient(90deg, #10b981, #06b6d4)" }}
          />
        </div>
      </div>

      {/* Project list */}
      <section>
        <h2 className="text-xl font-bold text-[var(--text)] mb-4" style={{ fontFamily: "var(--font-display, sans-serif)" }}>Proyectos</h2>
        <div className="space-y-3">
          {projects.map((p) => (
            <div key={p.projectId} className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-[var(--text)]">{p.title}</p>
                  <p className="text-xs text-[var(--text-muted)]">{p.subjectName}</p>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${p.percentage === 100 ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-700 text-slate-400"}`}>
                  {p.percentage}%
                </span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${p.percentage}%`, background: p.percentage === 100 ? "linear-gradient(90deg,#10b981,#06b6d4)" : "#334155" }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span>{p.completedSteps}/{p.totalSteps} pasos</span>
                {p.lastActivity && (
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {p.lastActivity}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Badges */}
      <section>
        <h2 className="text-xl font-bold text-[var(--text)] mb-4" style={{ fontFamily: "var(--font-display, sans-serif)" }}>Insignias</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl p-5 border flex flex-col items-center text-center gap-2 transition-all
                ${badge.earned
                  ? "bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
                  : "bg-[var(--surface)] border-[var(--border)] opacity-40 grayscale"
                }`}
            >
              <span className="text-4xl">{badge.emoji}</span>
              <p className={`font-bold text-sm ${badge.earned ? "text-emerald-400" : "text-[var(--text-muted)]"}`}>{badge.name}</p>
              <p className="text-xs text-[var(--text-muted)]">{badge.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
