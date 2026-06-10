export default function CallToAction() {
  return (
    <section
      className="py-16 sm:py-20"
      style={{ background: 'linear-gradient(135deg, #D964AF 0%, #DB579A 100%)' }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-5xl sm:text-6xl mb-6">🎓</div>
        <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight">
          ¡Forma parte del Diplomado TIC!
        </h2>
        <p className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto font-medium" style={{ color: 'rgba(255,255,255,0.9)' }}>
          Desarrolla competencias teóricas y prácticas para gestionar, implementar y optimizar
          soluciones tecnológicas basadas en las TIC en la región de Madre de Dios.
        </p>

        <div
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 mb-8"
          style={{ background: 'rgba(255,255,255,0.2)' }}
        >
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="text-white font-bold text-sm">
            Cupo mínimo: 35 participantes · Clases: Viernes y Sábados
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:postgrado@unamad.edu.pe?subject=Inscripci%C3%B3n%20Diplomado%20TIC%202025"
            className="inline-flex items-center justify-center gap-2 font-black text-lg px-10 py-5 rounded-full shadow-xl transition-all transform hover:-translate-y-1 text-white"
            style={{ background: '#4A1438' }}
          >
            Quiero Inscribirme
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#modulos"
            className="inline-flex items-center justify-center gap-2 font-bold text-lg px-10 py-5 rounded-full transition-all"
            style={{ background: 'rgba(255,255,255,0.25)', color: '#fff', border: '2px solid rgba(255,255,255,0.4)' }}
          >
            Ver Plan de Estudios
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
          <span>📍 Puerto Maldonado, Madre de Dios</span>
          <span className="hidden sm:block opacity-40">|</span>
          <span>🏛 UNAMAD · Facultad de Ingeniería · Unidad de Posgrado</span>
        </div>
      </div>
    </section>
  );
}
