import { programInfo } from '../data/unamadData';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden text-white"
      style={{ background: 'linear-gradient(135deg, #4A1438 0%, #7D2B5E 50%, #9E3A7E 100%)' }}
    >
      {/* Soft background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -left-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: '#DB579A' }}
        />
        <div
          className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: '#D964AF' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — Content */}
          <div>
            {/* Institution badge */}
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="Logo UNAMAD"
                className="w-16 h-16 object-contain"
                onError={e => { e.target.style.display = 'none'; }}
              />
              <div>
                <p className="font-bold text-sm">{programInfo.institution}</p>
                <p className="text-sm opacity-80">{programInfo.faculty}</p>
              </div>
            </div>

            {/* Tag */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 text-sm font-semibold"
              style={{ background: 'rgba(219,87,154,0.25)', border: '1px solid rgba(219,87,154,0.5)', color: '#F5C0E0' }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#D964AF' }} />
              Inscripciones Abiertas · {programInfo.location}
            </div>

            <h1 className="text-4xl sm:text-5xl font-black leading-tight mb-5">
              Diplomado en{' '}
              <span style={{ color: '#EE9AD8' }}>
                Tecnologías de la Información
              </span>{' '}
              y Comunicación
            </h1>

            <p className="text-base leading-relaxed mb-8 max-w-xl opacity-90">
              {programInfo.objective}
            </p>

            {/* Info pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: '⏱', text: `${programInfo.totalHours} Horas totales` },
                { icon: '📚', text: `${programInfo.totalModules} Módulos` },
                { icon: '📅', text: programInfo.classDays },
                { icon: '🖥️', text: programInfo.platform },
              ].map((p) => (
                <span
                  key={p.text}
                  className="inline-flex items-center gap-1.5 text-sm font-medium rounded-full px-4 py-1.5"
                  style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)' }}
                >
                  {p.icon} {p.text}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#inversion"
                className="inline-flex items-center gap-2 font-black text-base px-8 py-4 rounded-full shadow-lg transition-all transform hover:-translate-y-0.5"
                style={{ background: '#D964AF', color: '#fff' }}
              >
                Ver Costos e Inscripción
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#modulos"
                className="inline-flex items-center gap-2 font-semibold text-base px-8 py-4 rounded-full transition-all"
                style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.3)', color: '#fff' }}
              >
                Ver Plan de Estudios
              </a>
            </div>
          </div>

          {/* Right — Info card */}
          <div className="lg:pl-4">
            <div
              className="rounded-3xl p-8"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)' }}
            >
              <h2 className="font-black text-xl mb-6" style={{ color: '#EE9AD8' }}>
                Los 6 módulos del programa
              </h2>
              <div className="space-y-3">
                {[
                  { icon: '🌐', name: 'Redes y Seguridad', code: 'DTIC-M1' },
                  { icon: '🗄️', name: 'Bases de Datos', code: 'DTIC-M2' },
                  { icon: '💻', name: 'Desarrollo de Software', code: 'DTIC-M3' },
                  { icon: '🤖', name: 'Inteligencia Artificial', code: 'DTIC-M4' },
                  { icon: '🔒', name: 'Ciberseguridad', code: 'DTIC-M5' },
                  { icon: '📡', name: 'Internet de las Cosas', code: 'DTIC-M6' },
                ].map((item) => (
                  <div
                    key={item.code}
                    className="flex items-center justify-between rounded-xl px-4 py-3"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{item.icon}</span>
                      <div>
                        <p className="font-semibold text-sm text-white">{item.name}</p>
                        <p className="text-xs opacity-60">{item.code}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold opacity-70">64h · 4 créditos</span>
                  </div>
                ))}
              </div>

              <div
                className="mt-6 pt-6 flex items-center justify-between text-sm"
                style={{ borderTop: '1px solid rgba(255,255,255,0.18)' }}
              >
                <div>
                  <p className="opacity-60">Duración total</p>
                  <p className="font-black text-2xl text-white">{programInfo.totalHours} horas</p>
                </div>
                <div className="text-right">
                  <p className="opacity-60">Modalidad</p>
                  <p className="font-bold text-white">{programInfo.modalidad}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0 leading-none">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 48L1440 48L1440 24C1200 48 960 0 720 0C480 0 240 48 0 24L0 48Z" fill="#f8f4f9" />
        </svg>
      </div>
    </section>
  );
}
