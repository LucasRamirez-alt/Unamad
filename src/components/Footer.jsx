import { teamResponsibles, modules, programInfo } from '../data/unamadData';

export default function Footer() {
  return (
    <footer style={{ background: '#2D0A22', color: '#C8A0BC' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Logo UNAMAD"
                className="w-14 h-14 object-contain"
                onError={e => { e.target.style.display = 'none'; }}
              />
              <div>
                <p className="text-white font-black">{programInfo.shortInstitution}</p>
                <p className="text-xs opacity-70">{programInfo.faculty}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              {programInfo.institution}. {programInfo.location}.
            </p>
            <p className="text-xs mt-3 opacity-50">
              Lema: "Solo la verdad nos hace libres"
            </p>
          </div>

          {/* Modules */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Módulos
            </h4>
            <ul className="space-y-2">
              {modules.map((mod) => (
                <li key={mod.id}>
                  <a href="#modulos" className="text-sm transition-colors hover:text-white flex items-center gap-2 opacity-70 hover:opacity-100">
                    <span>{mod.icon}</span>
                    <span>{mod.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Secciones
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'El Programa', href: '#programa' },
                { label: 'Plan de Estudios', href: '#modulos' },
                { label: 'Metodología', href: '#metodologia' },
                { label: 'Costos', href: '#inversion' },
                { label: 'Requisitos', href: '#requisitos' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm opacity-70 hover:opacity-100 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Responsibles */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Equipo Responsable
            </h4>
            <ul className="space-y-1.5">
              {teamResponsibles.map((name) => (
                <li key={name} className="text-xs opacity-60">{name}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          <p className="text-xs opacity-50">
            © 2025 Universidad Nacional Amazónica de Madre de Dios. Todos los derechos reservados.
          </p>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: 'rgba(217,100,175,0.2)', color: '#EE9AD8' }}
          >
            ✓ Reconocido por SUNEDU
          </span>
        </div>
      </div>
    </footer>
  );
}
