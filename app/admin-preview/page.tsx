import { PlusCircle, Edit, Trash2, Users, BookOpen, Cpu, BarChart2, Eye, Activity } from "lucide-react";

export default function AdminPreviewPage() {
  const subjects = [
    { id: "electronica", name: "Electrónica Básica", projects: 3, students: 34 },
    { id: "arduino", name: "Arduino para Principiantes", projects: 5, students: 41 },
  ];

  const projects = [
    { id: "led-resistencia", title: "LED con Resistencia", subject: "Electrónica Básica", difficulty: "Básico", completed: 28 },
    { id: "divisor-voltaje", title: "Divisor de Voltaje", subject: "Electrónica Básica", difficulty: "Básico", completed: 15 },
    { id: "encender-led-basico", title: "Encender LED con Arduino", subject: "Electrónica Básica", difficulty: "Básico", completed: 8 },
    { id: "led-parpadeante", title: "LED Parpadeante (Blink)", subject: "Arduino", difficulty: "Básico", completed: 35 },
    { id: "lector-potenciometro", title: "Lector de Potenciómetro", subject: "Arduino", difficulty: "Intermedio", completed: 20 },
    { id: "led-rgb-arduino", title: "LED RGB con Arduino", subject: "Arduino", difficulty: "Básico", completed: 12 },
    { id: "sensor-ldr-arduino", title: "Sensor de Luz con LDR", subject: "Arduino", difficulty: "Intermedio", completed: 9 },
    { id: "matriz-led-8x8", title: "Matriz de LEDs 8x8", subject: "Arduino", difficulty: "Avanzado", completed: 4 },
  ];

  const difficultyStyle: Record<string, string> = {
    Básico: "bg-green-500/10 text-green-400 border-green-500/20",
    Intermedio: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Avanzado: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl animate-fade-in-up space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20 mb-3">
            🔒 Vista previa solo para demostración
          </div>
          <h1 className="text-3xl font-extrabold text-[var(--text)]" style={{ fontFamily: "var(--font-display, sans-serif)" }}>
            Panel del Profesor
          </h1>
          <p className="text-[var(--text-muted)] mt-1">Gestiona materias, proyectos y el progreso de tus alumnos.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(16,185,129,0.25)]">
          <PlusCircle className="w-4 h-4" /> Nueva Materia
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { icon: <Users className="w-5 h-5 text-blue-400" />, label: "Alumnos activos", value: "75" },
          { icon: <BookOpen className="w-5 h-5 text-emerald-400" />, label: "Materias", value: "2" },
          { icon: <Cpu className="w-5 h-5 text-purple-400" />, label: "Proyectos", value: "8" },
          { icon: <Activity className="w-5 h-5 text-cyan-400" />, label: "Proyectos activos", value: "4" },
          { icon: <Eye className="w-5 h-5 text-pink-400" />, label: "Visitas hoy", value: "12" },
          { icon: <BarChart2 className="w-5 h-5 text-yellow-400" />, label: "Promedio global", value: "62%" },
        ].map((s, i) => (
          <div key={i} className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--surface-2)] flex items-center justify-center shrink-0">{s.icon}</div>
            <div>
              <p className="text-xl font-extrabold text-[var(--text)]">{s.value}</p>
              <p className="text-xs text-[var(--text-muted)] leading-tight">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Subjects table */}
      <section>
        <h2 className="text-lg font-bold text-[var(--text)] mb-4" style={{ fontFamily: "var(--font-display, sans-serif)" }}>Materias</h2>
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                <th className="text-left px-5 py-3 text-[var(--text-muted)] font-semibold">Nombre</th>
                <th className="text-center px-5 py-3 text-[var(--text-muted)] font-semibold">Proyectos</th>
                <th className="text-center px-5 py-3 text-[var(--text-muted)] font-semibold">Alumnos</th>
                <th className="text-right px-5 py-3 text-[var(--text-muted)] font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((s, i) => (
                <tr key={i} className="border-b border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors">
                  <td className="px-5 py-4 font-medium text-[var(--text)]">{s.name}</td>
                  <td className="px-5 py-4 text-center text-[var(--text-muted)]">{s.projects}</td>
                  <td className="px-5 py-4 text-center text-[var(--text-muted)]">{s.students}</td>
                  <td className="px-5 py-4 flex gap-2 justify-end">
                    <button className="p-2 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"><Edit className="w-4 h-4" /></button>
                    <button className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Projects table */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[var(--text)]" style={{ fontFamily: "var(--font-display, sans-serif)" }}>Proyectos</h2>
          <button className="flex items-center gap-1.5 text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
            <PlusCircle className="w-4 h-4" /> Agregar proyecto
          </button>
        </div>
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                <th className="text-left px-5 py-3 text-[var(--text-muted)] font-semibold">Proyecto</th>
                <th className="text-left px-5 py-3 text-[var(--text-muted)] font-semibold">Materia</th>
                <th className="text-center px-5 py-3 text-[var(--text-muted)] font-semibold">Dificultad</th>
                <th className="text-center px-5 py-3 text-[var(--text-muted)] font-semibold">Completados</th>
                <th className="text-right px-5 py-3 text-[var(--text-muted)] font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => (
                <tr key={i} className="border-b border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors">
                  <td className="px-5 py-4 font-medium text-[var(--text)]">{p.title}</td>
                  <td className="px-5 py-4 text-[var(--text-muted)]">{p.subject}</td>
                  <td className="px-5 py-4 text-center">
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${difficultyStyle[p.difficulty]}`}>
                      {p.difficulty}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-center">
                    <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      {p.completed} alumnos
                    </span>
                  </td>
                  <td className="px-5 py-4 flex gap-2 justify-end">
                    <button className="p-2 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"><Edit className="w-4 h-4" /></button>
                    <button className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
