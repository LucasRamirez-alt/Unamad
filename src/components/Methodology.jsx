import { methodology } from '../data/unamadData';

export default function Methodology() {
  return (
    <section
      id="metodologia"
      className="py-16 sm:py-24"
      style={{ background: 'linear-gradient(135deg, #4A1438 0%, #6B2850 60%, #7D2B5E 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3"
            style={{ background: 'rgba(219,87,154,0.25)', color: '#F5C0E0' }}
          >
            Estrategias Didácticas
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Metodología de Enseñanza
          </h2>
          <p className="max-w-2xl mx-auto text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Se utilizarán estrategias didácticas activas que combinan teoría y práctica, fomentando
            el análisis crítico y la cooperación entre los participantes, conjuntamente con una
            evaluación continua.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {methodology.map((item, i) => (
            <div
              key={item.title}
              className="group rounded-2xl p-6 transition-all cursor-default"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                  style={{ background: 'rgba(217,100,175,0.2)', border: '1px solid rgba(217,100,175,0.35)' }}
                >
                  {item.icon}
                </div>
                <div>
                  <span className="text-xs font-bold" style={{ color: '#DB579A' }}>0{i + 1}</span>
                  <h3 className="text-white font-bold text-sm mt-0.5 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recursos Didácticos */}
        <div
          className="mt-10 rounded-3xl p-8"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.15)' }}
        >
          <h3 className="text-white font-black text-lg mb-4" style={{ color: '#EE9AD8' }}>
            Recursos Didácticos
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <p className="text-white font-semibold text-sm">Presentaciones Multimedia</p>
                <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Diapositivas, videos, animaciones e infografías para facilitar la comprensión de los contenidos.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🌐</span>
              <div>
                <p className="text-white font-semibold text-sm">Recursos Digitales</p>
                <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Portales educativos, repositorios de recursos y herramientas online para ampliar conocimientos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
