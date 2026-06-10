import { financialInfo, modules } from '../data/unamadData';

export default function FinancialSection() {
  const { costs, minParticipants, platform, certificationTypes } = financialInfo;

  return (
    <section id="inversion" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3"
            style={{ background: 'rgba(217,100,175,0.12)', color: '#9E3A7E' }}
          >
            Inversión
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4" style={{ color: '#4A1438' }}>
            Costos del Programa
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            El programa es de financiamiento propio. Los costos por participante son los siguientes:
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* Cost cards */}
          <div className="lg:col-span-3 space-y-4">

            {/* Matrícula */}
            <div
              className="rounded-2xl p-6 bg-white"
              style={{ border: '2px solid #F0D4EC' }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-black text-slate-800 text-lg">Matrícula</h3>
                  <p className="text-slate-500 text-sm mt-0.5">Pago único al inicio del programa</p>
                </div>
                <p className="text-3xl font-black flex-shrink-0" style={{ color: '#7D2B5E' }}>
                  S/. 200
                </p>
              </div>
            </div>

            {/* Módulos */}
            <div
              className="rounded-2xl p-6"
              style={{ border: '2px solid #7D2B5E', background: 'rgba(125,43,94,0.04)' }}
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                      style={{ background: '#7D2B5E' }}
                    >
                      Pago por módulo
                    </span>
                  </div>
                  <h3 className="font-black text-slate-800 text-lg">Costo por Módulo</h3>
                  <p className="text-slate-500 text-sm">S/. 300 × 6 módulos = S/. 1,800</p>
                </div>
                <p className="text-3xl font-black flex-shrink-0" style={{ color: '#7D2B5E' }}>
                  S/. 300
                </p>
              </div>

              {/* Module list */}
              <div className="grid sm:grid-cols-2 gap-2">
                {modules.map((mod) => (
                  <div
                    key={mod.code}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-xs"
                    style={{ background: 'rgba(125,43,94,0.07)' }}
                  >
                    <span className="flex items-center gap-1.5 font-medium text-slate-700">
                      {mod.icon} {mod.name}
                    </span>
                    <span className="font-bold" style={{ color: '#7D2B5E' }}>S/. 300</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificación */}
            <div
              className="rounded-2xl p-6 bg-white"
              style={{ border: '2px solid #F0D4EC' }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-black text-slate-800 text-lg">Certificación</h3>
                  <p className="text-slate-500 text-sm mt-0.5">Por concepto de emisión del diploma al concluir</p>
                </div>
                <p className="text-3xl font-black flex-shrink-0" style={{ color: '#7D2B5E' }}>
                  S/. 50
                </p>
              </div>
            </div>

            {/* Min participants note */}
            <div
              className="flex items-start gap-3 rounded-xl p-4 text-sm"
              style={{ background: '#FEF9EC', border: '1px solid #F5E5A0', color: '#7A5C00' }}
            >
              <span className="text-xl flex-shrink-0">ℹ️</span>
              <p>
                <strong>Importante:</strong> El programa requiere un mínimo de{' '}
                <strong>{minParticipants} participantes matriculados</strong> para aperturarse.
                En caso contrario, no se abre el programa.
              </p>
            </div>
          </div>

          {/* Right side */}
          <div className="lg:col-span-2 space-y-5">

            {/* Platform */}
            <div
              className="rounded-3xl p-6"
              style={{ background: 'linear-gradient(135deg, #7D2B5E, #9E3A7E)' }}
            >
              <p className="text-sm font-bold mb-1" style={{ color: '#EE9AD8' }}>Plataforma Virtual</p>
              <div className="flex items-center gap-3">
                <span className="text-4xl">🖥️</span>
                <div>
                  <p className="text-white font-black text-xl">{platform}</p>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    Clases sincrónicas vía videollamada
                  </p>
                </div>
              </div>
            </div>

            {/* Evaluación */}
            <div
              className="rounded-3xl p-6 bg-white"
              style={{ border: '1px solid #F0D4EC' }}
            >
              <h3 className="font-black text-lg mb-4" style={{ color: '#4A1438' }}>Evaluación</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                La evaluación del aprendizaje se realizará de manera continua y formativa, a través de:
              </p>
              <ul className="mt-3 space-y-2">
                {[
                  'Participación activa en las actividades',
                  'Realización de ejercicios prácticos',
                  'Elaboración de trabajos individuales y grupales',
                  'Presentación de un proyecto final',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#D964AF' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="mailto:postgrado@unamad.edu.pe?subject=Consulta%20Diplomado%20TIC"
              className="flex items-center justify-center gap-2 w-full font-black text-base py-4 px-6 rounded-2xl transition-colors shadow-lg text-white"
              style={{ background: '#D964AF' }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Solicitar Información
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
