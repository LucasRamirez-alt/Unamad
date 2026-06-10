import { useState } from 'react';
import { modules } from '../data/unamadData';

const moduleColors = [
  { bg: '#9E3A7E', light: '#F5D5ED' },
  { bg: '#7D2B5E', light: '#F2CEEA' },
  { bg: '#8B3580', light: '#F3D2EE' },
  { bg: '#B04A90', light: '#F7DAF0' },
  { bg: '#6B1F51', light: '#EFC8E4' },
  { bg: '#C055A0', light: '#F8DCEE' },
];

function ModuleCard({ mod, index }) {
  const [expanded, setExpanded] = useState(false);
  const color = moduleColors[index] || moduleColors[0];

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow"
      style={{ border: '1px solid #F0D4EC' }}
    >
      {/* Header */}
      <div className="p-6" style={{ background: color.bg }}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.18)' }}
            >
              {mod.icon}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: 'rgba(255,255,255,0.65)' }}>
                Módulo {index + 1} · {mod.code}
              </p>
              <h3 className="text-white font-black text-xl leading-tight">
                {mod.name}
              </h3>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-white font-black text-2xl">{mod.hours}h</p>
            <p style={{ color: 'rgba(255,255,255,0.65)' }} className="text-xs">{mod.credits} créditos</p>
          </div>
        </div>

        <div className="flex gap-3 mt-4">
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}
          >
            {mod.syncHours}h Sincrónico
          </span>
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}
          >
            {mod.asyncHours}h Asincrónico
          </span>
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}
          >
            4 semanas
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <p className="text-slate-600 text-sm leading-relaxed mb-4">{mod.summary}</p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm font-semibold transition-colors"
          style={{ color: color.bg }}
        >
          {expanded ? 'Ocultar contenido' : 'Ver contenido del módulo'}
          <svg
            className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {expanded && (
          <ul className="mt-4 space-y-2">
            {mod.topics.map((topic) => (
              <li key={topic} className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: color.bg }}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-slate-700 text-sm">{topic}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function StudyPlan() {
  return (
    <section
      id="modulos"
      className="relative overflow-hidden py-16 sm:py-24"
      style={{ background: 'linear-gradient(150deg, #2D0A22 0%, #4A1438 45%, #6B1F51 100%)' }}
    >
      {/* Logo UNAMAD como marca de agua difuminada */}
      <img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        className="absolute select-none pointer-events-none"
        style={{
          width: '680px',
          height: '680px',
          objectFit: 'contain',
          opacity: 0.07,
          filter: 'blur(4px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'screen',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3"
            style={{ background: 'rgba(219,87,154,0.25)', color: '#F5C0E0' }}
          >
            Plan de Estudios
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4 text-white">
            6 Módulos Especializados
          </h2>
          <p className="max-w-2xl mx-auto text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Cada módulo tiene <strong className="text-white">64 horas</strong> (40 sincrónicas + 24 asincrónicas),{' '}
            <strong className="text-white">4 créditos</strong> y <strong className="text-white">4 semanas</strong> de duración.
            Las sesiones se imparten los <strong className="text-white">viernes y sábados</strong>.
          </p>
        </div>

        {/* Module Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {modules.map((mod, i) => (
            <ModuleCard key={mod.id} mod={mod} index={i} />
          ))}
        </div>

        {/* Summary bar */}
        <div
          className="mt-10 rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
        >
          {[
            { label: 'Total de Horas', value: '384h' },
            { label: 'Módulos', value: '6' },
            { label: 'Total Créditos', value: '24' },
            { label: 'Semanas de clases', value: '24' },
          ].map((item) => (
            <div key={item.label}>
              <p className="font-black text-3xl" style={{ color: '#EE9AD8' }}>{item.value}</p>
              <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.65)' }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
