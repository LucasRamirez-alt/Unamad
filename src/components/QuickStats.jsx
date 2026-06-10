import { quickStats, programInfo } from '../data/unamadData';

export default function QuickStats() {
  return (
    <section id="programa" className="py-16 sm:py-20" style={{ background: '#f8f4f9' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section label */}
        <div className="text-center mb-10">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3"
            style={{ background: 'rgba(217,100,175,0.12)', color: '#9E3A7E' }}
          >
            Información General
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-3" style={{ color: '#4A1438' }}>
            Estructura del Programa
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            El Diplomado en Tecnologías de la Información y Comunicación tiene una duración total
            de <strong>{programInfo.totalHours} horas</strong>, distribuidas en {programInfo.totalModules} módulos,
            con sesiones los <strong>{programInfo.classDays}</strong>.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              style={{ border: '1px solid #F2D5EC' }}
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="flex items-baseline justify-center gap-1 flex-wrap">
                <span className="text-4xl sm:text-5xl font-black" style={{ color: '#7D2B5E' }}>
                  {stat.value}
                </span>
                <span className="text-lg font-bold" style={{ color: '#D964AF' }}>{stat.unit}</span>
              </div>
              <p className="text-slate-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Program objectives */}
        <div
          className="rounded-3xl p-8 sm:p-10"
          style={{ background: 'linear-gradient(135deg, #7D2B5E 0%, #9E3A7E 100%)' }}
        >
          <div className="grid sm:grid-cols-3 gap-8 text-white">
            <div>
              <h3 className="font-black text-lg mb-3" style={{ color: '#EE9AD8' }}>
                Objetivo General
              </h3>
              <p className="text-sm leading-relaxed opacity-90">
                Brindar conocimientos y habilidades en TIC para diseñar, implementar y gestionar
                soluciones tecnológicas innovadoras que mejoren los procesos organizacionales.
              </p>
            </div>
            <div>
              <h3 className="font-black text-lg mb-3" style={{ color: '#EE9AD8' }}>
                Objetivos Específicos
              </h3>
              <ul className="text-sm space-y-2 opacity-90">
                <li className="flex gap-2">
                  <span className="mt-1 flex-shrink-0">▸</span>
                  Dominar los fundamentos teóricos y prácticos de las TIC.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 flex-shrink-0">▸</span>
                  Desarrollar habilidades en sistemas de información, redes y bases de datos.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 flex-shrink-0">▸</span>
                  Evaluar e implementar soluciones innovadoras que mejoren la productividad.
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-lg mb-3" style={{ color: '#EE9AD8' }}>
                Competencia General
              </h3>
              <p className="text-sm leading-relaxed opacity-90">
                Diseña, implementa y gestiona soluciones TIC para apoyar la toma de decisiones
                estratégicas y fomentar la transformación digital en entornos profesionales y organizacionales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
