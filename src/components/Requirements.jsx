import { admissionDocs, approvalRequirements, ingresanteProfile, certificationTypes } from '../data/unamadData';

export default function Requirements() {
  return (
    <section id="requisitos" className="py-16 sm:py-24" style={{ background: '#f8f4f9' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3"
            style={{ background: 'rgba(217,100,175,0.12)', color: '#9E3A7E' }}
          >
            Proceso de Admisión
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4" style={{ color: '#4A1438' }}>
            Requisitos de Postulación
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Los postulantes deben contar con título profesional o grado de bachiller
            reconocido por SUNEDU, o grados obtenidos en el extranjero y revalidados por SUNEDU.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Left column */}
          <div className="space-y-6">
            {/* Admission docs */}
            <div className="bg-white rounded-3xl p-8 shadow-sm" style={{ border: '1px solid #F0D4EC' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#7D2B5E' }}>
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-black" style={{ color: '#4A1438' }}>Documentos Requeridos</h3>
              </div>
              <ul className="space-y-4">
                {admissionDocs.map((doc, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold text-white"
                      style={{ background: '#7D2B5E' }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed">{doc}</p>
                  </li>
                ))}
              </ul>
              <div
                className="mt-6 p-4 rounded-xl text-sm"
                style={{ background: '#FEF3F0', border: '1px solid #F5D0C8', color: '#9B3A22' }}
              >
                ⚠️ La universidad se reserva el derecho de verificar la autenticidad de los documentos presentados y actuar de acuerdo a ley en caso de infracción.
              </div>
            </div>

            {/* Approval requirements */}
            <div className="bg-white rounded-3xl p-8 shadow-sm" style={{ border: '1px solid #F0D4EC' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: '#F5D5ED' }}>
                  🎓
                </div>
                <h3 className="text-xl font-black" style={{ color: '#4A1438' }}>Requisitos para Aprobar</h3>
              </div>
              <ul className="space-y-3 mb-6">
                {approvalRequirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#7D2B5E' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-slate-700 text-sm">{req}</p>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl p-4 text-center" style={{ background: 'rgba(125,43,94,0.08)' }}>
                  <p className="text-2xl font-black" style={{ color: '#7D2B5E' }}>80%</p>
                  <p className="text-slate-500 text-xs mt-1">Asistencia mínima</p>
                </div>
                <div className="rounded-xl p-4 text-center" style={{ background: '#F5D5ED' }}>
                  <p className="text-2xl font-black" style={{ color: '#7D2B5E' }}>14/20</p>
                  <p className="text-slate-500 text-xs mt-1">Nota mínima aprobatoria</p>
                </div>
              </div>
              <p className="text-slate-500 text-xs mt-4">
                Los estudiantes con asistencia mínima y nota menor a 14 podrán solicitar un certificado de participación.
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Ingresante profile */}
            <div className="rounded-3xl p-8" style={{ background: '#7D2B5E' }}>
              <h3 className="font-black text-lg text-white mb-4">Perfil del Ingresante</h3>
              <ul className="space-y-3">
                {ingresanteProfile.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: '#EE9AD8' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>{item}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-3xl p-8 shadow-sm" style={{ border: '1px solid #F0D4EC' }}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-3xl">🏅</span>
                <h3 className="text-xl font-black" style={{ color: '#4A1438' }}>Certificaciones</h3>
              </div>
              <p className="text-slate-500 text-sm mb-4">
                La certificación se efectuará en función al informe previo de la Coordinación del Diplomado,
                en coordinación con la Unidad de Posgrado.
              </p>
              <ul className="space-y-3">
                {certificationTypes.map((cert, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#D964AF' }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-slate-700 text-sm">{cert}</p>
                  </li>
                ))}
              </ul>
              <p className="text-slate-400 text-xs mt-4">
                * Previo pago por concepto de certificación y estar al día en los pagos por los módulos concluidos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
