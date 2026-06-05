import { getSubject } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, ChevronRight, Gauge } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";

interface Props {
  params: Promise<{ slug: string }>;
}

const difficultyConfig = {
  Básico:    { strip: "rgba(34,197,94,0.8)",  badge: "rgba(34,197,94,0.1)",  border: "rgba(34,197,94,0.3)",  text: "#4ade80" },
  Intermedio:{ strip: "rgba(234,179,8,0.8)",  badge: "rgba(234,179,8,0.1)",  border: "rgba(234,179,8,0.3)",  text: "#facc15" },
  Avanzado:  { strip: "rgba(239,68,68,0.8)",  badge: "rgba(239,68,68,0.1)",  border: "rgba(239,68,68,0.3)",  text: "#f87171" },
};

export default async function SubjectPage({ params }: Props) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <div
        className="relative overflow-hidden border-b py-16"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={subject.imageUrl}
            alt={subject.name}
            className="w-full h-full object-cover"
            style={{ opacity: 0.07 }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, var(--surface) 40%, transparent)" }}
          />
        </div>

        <div className="container mx-auto px-4 max-w-5xl relative z-10 animate-fade-in-up">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium mb-5 gap-1 transition-colors"
            style={{ color: "var(--text-muted)" }}
          >
            <ArrowLeft className="w-4 h-4" /> Volver a rutas
          </Link>
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: subject.name }]} />

          <div className="flex flex-wrap items-center gap-3 mb-4 mt-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-medium border"
              style={{ background: "rgba(0,212,170,0.08)", borderColor: "rgba(0,212,170,0.25)", color: "var(--primary)" }}
            >
              Curso Completo
            </span>
            <span className="text-sm flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
              <Clock className="w-4 h-4" /> 12 Horas
            </span>
            <span className="text-sm" style={{ color: "var(--text-muted)" }}>
              {subject.projects.length} proyectos
            </span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-extrabold mb-4"
            style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
          >
            {subject.name}
          </h1>
          <p className="text-lg max-w-2xl leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {subject.description}
          </p>
        </div>
      </div>

      {/* Projects */}
      <div className="container mx-auto px-4 max-w-5xl py-12">
        <h2
          className="text-2xl font-bold mb-8"
          style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
        >
          Proyectos Prácticos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subject.projects.map((project, i) => {
            const diff = project.difficulty ? difficultyConfig[project.difficulty] : null;

            return (
              <Link href={`/proyectos/${project.id}`} key={project.id} className="group block h-full">
                <div
                  className="h-full flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    animationDelay: `${i * 90}ms`,
                  }}
                  onMouseEnter={() => {}}
                >
                  {/* Gradient top strip by difficulty */}
                  <div
                    className="h-1 w-full shrink-0"
                    style={{
                      background: diff
                        ? `linear-gradient(90deg, ${diff.strip}, transparent)`
                        : `linear-gradient(90deg, rgba(0,212,170,0.6), transparent)`,
                    }}
                  />

                  {/* Image */}
                  <div className="h-40 overflow-hidden relative shrink-0">
                    <div
                      className="absolute inset-0 z-10"
                      style={{ background: "linear-gradient(to top, rgba(10,14,26,0.85), transparent)" }}
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-3 left-4 z-20">
                      <span
                        className="text-xs px-2 py-1 rounded-full backdrop-blur-sm"
                        style={{ background: "rgba(10,14,26,0.7)", color: "var(--text-muted)", border: "1px solid var(--border)" }}
                      >
                        {project.steps.length} pasos
                      </span>
                    </div>
                    {diff && project.difficulty && (
                      <div className="absolute top-3 right-3 z-20">
                        <span
                          className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border backdrop-blur-sm"
                          style={{ background: diff.badge, borderColor: diff.border, color: diff.text }}
                        >
                          <Gauge className="w-3 h-3" />
                          {project.difficulty}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3
                      className="text-lg font-bold mb-1.5 transition-colors duration-200"
                      style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
                    >
                      {project.title}
                    </h3>

                    {project.tiempo && (
                      <div className="flex items-center gap-1.5 mb-2">
                        <Clock className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{project.tiempo}</span>
                      </div>
                    )}

                    <p className="text-sm flex-1 mb-4 line-clamp-2 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {project.description}
                    </p>
                    <div className="flex items-center justify-end text-sm font-medium" style={{ color: "var(--primary)" }}>
                      Iniciar proyecto
                      <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
