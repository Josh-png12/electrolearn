import { findProjectById } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Gauge } from "lucide-react";
import Checklist from "./Checklist";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SimulatorPanel from "./SimulatorPanel";
import CommonErrors from "./CommonErrors";
import ComponentsModal from "./ComponentsModal";

interface Props {
  params: Promise<{ id: string }>;
}

const difficultyConfig = {
  Básico:    { bg: "rgba(34,197,94,0.1)",  border: "rgba(34,197,94,0.3)",  text: "#4ade80" },
  Intermedio:{ bg: "rgba(234,179,8,0.1)",  border: "rgba(234,179,8,0.3)",  text: "#facc15" },
  Avanzado:  { bg: "rgba(239,68,68,0.1)",  border: "rgba(239,68,68,0.3)",  text: "#f87171" },
};

const DEMO_VIDEO_URL = "https://www.youtube.com/embed/fJWR7dBuc18";

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const result = findProjectById(id);
  if (!result) notFound();

  const { subject, project } = result;
  const diffStyle = project.difficulty ? difficultyConfig[project.difficulty] : null;

  return (
    <div className="flex flex-col w-full animate-fade-in-up">
      {/* Top bar */}
      <div className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
        <div className="container mx-auto px-4 max-w-7xl h-12 flex items-center justify-between">
          <Link
            href={`/materias/${subject.id}`}
            className="inline-flex items-center text-sm font-medium gap-1 transition-colors"
            style={{ color: "var(--text-muted)" }}
          >
            <ArrowLeft className="w-4 h-4" /> Volver a {subject.name}
          </Link>
          <span className="text-xs hidden md:block" style={{ color: "rgba(148,163,184,0.4)" }}>
            Laboratorio Virtual · ElectroLearn
          </span>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl py-8 space-y-6">
        <Breadcrumbs items={[
          { label: "Inicio", href: "/" },
          { label: subject.name, href: `/materias/${subject.id}` },
          { label: project.title },
        ]} />

        {/* Header */}
        <header className="space-y-3">
          <div
            className="inline-flex items-center text-xs px-3 py-1 rounded-full border font-medium"
            style={{ background: "rgba(0,212,170,0.08)", borderColor: "rgba(0,212,170,0.25)", color: "var(--primary)" }}
          >
            Proyecto de {subject.name}
          </div>

          <h1
            className="text-3xl md:text-4xl font-extrabold"
            style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
          >
            {project.title}
          </h1>

          <div className="flex items-center gap-2 flex-wrap">
            {diffStyle && project.difficulty && (
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border"
                style={{ background: diffStyle.bg, borderColor: diffStyle.border, color: diffStyle.text }}
              >
                <Gauge className="w-3 h-3" />
                {project.difficulty}
              </span>
            )}
            {project.tiempo && (
              <span
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border"
                style={{ background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--text-muted)" }}
              >
                <Clock className="w-3 h-3" />
                {project.tiempo}
              </span>
            )}
            {project.components && project.components.length > 0 && (
              <ComponentsModal
                components={project.components}
                projectTitle={project.title}
              />
            )}
          </div>

          <p style={{ color: "var(--text-muted)" }} className="max-w-2xl text-sm leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Checklist panel */}
          <div className="lg:col-span-5">
            <div
              className="rounded-2xl p-6 shadow-xl relative overflow-hidden"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div
                className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl pointer-events-none"
                style={{ background: "rgba(0,212,170,0.04)" }}
              />
              <h2
                className="text-lg font-bold mb-5"
                style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
              >
                Plan de Trabajo
              </h2>
              <Checklist
                projectId={project.id}
                steps={project.steps}
                concepts={project.concepts}
                videoUrl={DEMO_VIDEO_URL}
              />
            </div>
          </div>

          {/* Simulator */}
          <div className="lg:col-span-7">
            <SimulatorPanel
              src={project.simulatorUrl ?? "https://www.tinkercad.com/embed/eZ5Dgiuv4DA?editbtn=1"}
              title={project.title}
            />
          </div>
        </div>

        {/* Common Errors */}
        {project.commonErrors && project.commonErrors.length > 0 && (
          <CommonErrors errors={project.commonErrors} />
        )}

        <ForumMock projectTitle={project.title} />
      </div>
    </div>
  );
}

function ForumMock({ projectTitle: _ }: { projectTitle: string }) {
  const comments = [
    { author: "María G.", time: "hace 2 días", text: "¡Excelente proyecto! Tuve que usar una resistencia de 330Ω en lugar de 220Ω porque me quedé sin partes, y funcionó perfectamente.", avatar: "MG", color: "#00d4aa" },
    { author: "Carlos V.", time: "hace 5 días", text: "Consejo: asegúrate de que el cátodo del LED apunte hacia tierra, yo lo conecté al revés la primera vez y no encendía.", avatar: "CV", color: "#3b82f6" },
    { author: "Prof. Elena R.", time: "hace 1 semana", text: "Recuerda que el cálculo de la resistencia depende del voltaje directo de tu LED específico (varía entre 1.8V y 3.3V). ¡Siempre consulta el datasheet!", avatar: "ER", color: "#f59e0b" },
  ];

  return (
    <section className="mt-4">
      <h2
        className="text-xl font-bold mb-4"
        style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
      >
        Foro de la Comunidad
      </h2>
      <div className="space-y-3">
        {comments.map((c, i) => (
          <div
            key={i}
            className="rounded-xl p-4 flex gap-3 border"
            style={{ background: "var(--surface)", borderColor: "var(--border)" }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
              style={{ background: `${c.color}18`, border: `1px solid ${c.color}40`, color: c.color }}
            >
              {c.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>{c.author}</span>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{c.time}</span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{c.text}</p>
            </div>
          </div>
        ))}
        <p className="text-center text-xs" style={{ color: "rgba(148,163,184,0.35)" }}>
          — Foro de demostración. Registro próximamente. —
        </p>
      </div>
    </section>
  );
}
