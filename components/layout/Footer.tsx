export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950 mt-auto">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg text-white mb-4 flex items-center gap-2">
              ElectroLearn
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              La plataforma definitiva para aprender electrónica, construir circuitos reales y programar microcontroladores desde cero.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Documentación</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Comunidad</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Simuladores</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>hola@electrolearn.demo</li>
              <li>Av. Tecnológica 1024, CDMX</li>
              <li>+52 55 1234 5678</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ElectroLearn Demo. Todos los derechos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
