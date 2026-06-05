import { mockData } from "@/lib/mock-data";
import SubjectCard from "@/components/shared/SubjectCard";
import { Zap, ShieldCheck, Code, ArrowRight, BookOpen, Users, Cpu } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const totalProjects = mockData.reduce((acc, s) => acc + s.projects.length, 0);

  return (
    <div className="flex flex-col w-full">
      {/* HERO */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        {/* Radial gradient */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,212,170,0.12), transparent)" }}
        />
        {/* Top border line */}
        <div
          className="absolute top-0 inset-x-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,170,0.35), transparent)" }}
        />

        <div className="container mx-auto px-4 max-w-5xl text-center animate-fade-in-up">
          {/* Live badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-8 uppercase tracking-widest border"
            style={{ background: "rgba(0,212,170,0.08)", borderColor: "rgba(0,212,170,0.25)", color: "var(--primary)" }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: "var(--primary)" }}
              />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: "var(--primary)" }} />
            </span>
            Laboratorio de Electrónica Digital · Demo
          </div>

          <h1
            className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-[1.05]"
            style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
          >
            Diseña el futuro,
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)" }}
            >
              un circuito a la vez.
            </span>
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: "var(--text-muted)" }}>
            ElectroLearn es la plataforma para dominar electrónica y microcontroladores con proyectos inmersivos, simulaciones Tinkercad y herramientas de ingeniería.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="#materias"
              className="px-8 py-4 font-bold rounded-xl transition-all text-base"
              style={{
                background: "var(--primary)",
                color: "#0a0e1a",
                boxShadow: "0 0 25px rgba(0,212,170,0.3)",
              }}
            >
              Comenzar a aprender →
            </Link>
            <Link
              href="/calculadora"
              className="px-8 py-4 font-medium rounded-xl transition-all text-base border"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              Calculadora de Ohm
            </Link>
          </div>

          {/* Hero stats */}
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: <Cpu className="w-4 h-4" />, value: `${totalProjects}`, label: "Proyectos disponibles" },
              { icon: <BookOpen className="w-4 h-4" />, value: "2", label: "Materias activas" },
              { icon: <Users className="w-4 h-4" />, value: "75+", label: "Alumnos aprendiendo" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border"
                style={{
                  background: "rgba(15,22,41,0.6)",
                  borderColor: "var(--border)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span style={{ color: "var(--primary)" }}>{stat.icon}</span>
                <span className="font-extrabold" style={{ color: "var(--text)" }}>{stat.value}</span>
                <span style={{ color: "var(--text-muted)" }}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section
        className="py-20 border-y"
        style={{ background: "rgba(15,22,41,0.4)", borderColor: "var(--border)" }}
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Zap className="w-7 h-7" />, color: "var(--secondary)", glow: "rgba(59,130,246,0.12)", title: "Simuladores Integrados", desc: "Verifica tus circuitos en Tinkercad antes de tocar un componente físico. Sin riesgos, solo aprendizaje." },
              { icon: <ShieldCheck className="w-7 h-7" />, color: "var(--primary)", glow: "rgba(0,212,170,0.1)", title: "Progresión Guiada", desc: "Checklists interactivos que guardan tu progreso en tiempo real. Aprende paso a paso y a tu propio ritmo." },
              { icon: <Code className="w-7 h-7" />, color: "#a78bfa", glow: "rgba(139,92,246,0.1)", title: "Código y Hardware", desc: "Domina tanto el diseño de circuitos analógicos como la programación de Arduino en C++." },
            ].map((b, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center space-y-4 animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center border mb-2"
                  style={{ background: b.glow, borderColor: `${b.color}40`, color: b.color }}
                >
                  {b.icon}
                </div>
                <h3 className="text-xl font-bold" style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}>
                  {b.title}
                </h3>
                <p className="leading-relaxed text-sm max-w-xs" style={{ color: "var(--text-muted)" }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section id="materias" className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-end justify-between mb-12 gap-4 flex-wrap">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "var(--primary)" }}>
                Rutas de Aprendizaje
              </p>
              <h2
                className="text-3xl md:text-4xl font-extrabold"
                style={{ color: "var(--text)", fontFamily: "var(--font-display)" }}
              >
                Elige tu materia
              </h2>
            </div>
            <Link
              href="/roadmap"
              className="flex items-center gap-1 text-sm transition-colors"
              style={{ color: "var(--text-muted)" }}
            >
              Ver roadmap completo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockData.map((subject, i) => (
              <div
                key={subject.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <SubjectCard subject={subject} index={i} />
              </div>
            ))}

            {/* Coming soon */}
            <div className="animate-fade-in-up" style={{ animationDelay: `${mockData.length * 120}ms` }}>
              <div
                className="h-full flex flex-col rounded-2xl border overflow-hidden opacity-60"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, rgba(107,114,128,0.5), transparent)" }} />
                <div className="h-48 relative overflow-hidden">
                  <div
                    className="absolute inset-0 z-10"
                    style={{ background: "linear-gradient(to top, rgba(10,14,26,0.85), transparent)" }}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1535378917042-10a22c95931a?q=80&w=800&auto=format&fit=crop"
                    alt="Sensores y Actuadores"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 z-20">
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-sm"
                      style={{ background: "rgba(15,22,41,0.8)", borderColor: "var(--border)", color: "var(--text-muted)" }}
                    >
                      Próximamente
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3
                    className="text-xl font-extrabold mb-2"
                    style={{ color: "var(--text-muted)", fontFamily: "var(--font-display)" }}
                  >
                    Sensores y Actuadores
                  </h3>
                  <p className="text-sm flex-1 line-clamp-3 leading-relaxed opacity-70" style={{ color: "var(--text-muted)" }}>
                    Domina sensores de temperatura, ultrasonido, movimiento y controla motores, servos y displays. El puente entre el código y el mundo físico.
                  </p>
                  <div className="text-sm font-semibold mt-4" style={{ color: "var(--text-muted)" }}>
                    En desarrollo…
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
