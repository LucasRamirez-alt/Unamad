import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'El Programa', href: '#programa' },
    { label: 'Plan de Estudios', href: '#modulos' },
    { label: 'Metodología', href: '#metodologia' },
    { label: 'Inversión', href: '#inversion' },
    { label: 'Requisitos', href: '#requisitos' },
  ];

  return (
    <nav className="sticky top-0 z-50 shadow-lg" style={{ background: '#4A1438' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            {/* Coloca logo.png en la carpeta public/ del proyecto */}
            <img
              src="/logo.png"
              alt="Logo UNAMAD"
              className="w-11 h-11 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div
              className="w-11 h-11 rounded-full bg-white items-center justify-center flex-shrink-0"
              style={{ display: 'none' }}
            >
              <span className="font-black text-xs" style={{ color: '#4A1438' }}>UN</span>
            </div>
            <div className="hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight">UNAMAD</p>
              <p className="text-sm" style={{ color: '#E8A8D8' }}>Diplomado TIC</p>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium transition-colors"
                style={{ color: '#F0D0E8' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = '#F0D0E8'}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#inversion"
              className="hidden sm:inline-flex font-bold text-sm px-5 py-2 rounded-full transition-colors"
              style={{ background: '#D964AF', color: '#fff' }}
            >
              Inscríbete
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-white p-2"
              aria-label="Menú"
            >
              {open ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 border-t mt-2 pt-3" style={{ borderColor: '#6B2850' }}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium"
                style={{ color: '#F0D0E8' }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#inversion"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex font-bold text-sm px-5 py-2 rounded-full"
              style={{ background: '#D964AF', color: '#fff' }}
            >
              Inscríbete ahora
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
