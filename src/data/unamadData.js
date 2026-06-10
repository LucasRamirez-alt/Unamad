// Toda la información extraída directamente del documento oficial UNAMAD 2024

export const programInfo = {
  name: 'Diplomado de Postgrado en Tecnologías de la Información y Comunicación',
  shortName: 'Diplomado TIC',
  institution: 'Universidad Nacional Amazónica de Madre de Dios',
  shortInstitution: 'UNAMAD',
  faculty: 'Facultad de Ingeniería – Unidad de Posgrado',
  location: 'Puerto Maldonado, 2024',
  totalHours: 384,
  totalModules: 6,
  creditsPerModule: 4,
  totalCredits: 24,
  classDays: 'Viernes y Sábados',
  weeksPerModule: 4,
  modalidad: 'Semipresencial',
  platform: 'Google Meet',
  objective:
    'Brindar a los participantes los conocimientos y habilidades necesarios en el campo de las tecnologías de la información y la comunicación (TIC), permitiéndoles diseñar, implementar y gestionar soluciones tecnológicas innovadoras que mejoren los procesos organizacionales y optimicen el uso de los recursos tecnológicos.',
};

export const quickStats = [
  { value: '384', unit: 'Horas', label: 'Duración total del programa', icon: '⏱' },
  { value: '6', unit: 'Módulos', label: 'Especializados en TIC', icon: '📚' },
  { value: '24', unit: 'Créditos', label: 'Académicos (4 por módulo)', icon: '🎓' },
  { value: '35', unit: 'Vacantes', label: 'Mínimo para apertura', icon: '👥' },
];

export const modules = [
  {
    id: 1,
    code: 'DTIC-M1',
    name: 'Redes y Seguridad',
    hours: 64,
    syncHours: 40,
    asyncHours: 24,
    credits: 4,
    icon: '🌐',
    summary:
      'Diseñar, implementar y administrar sistemas de redes seguros, garantizando la confidencialidad, integridad y disponibilidad de la información para identificar, evaluar y mitigar las amenazas a la seguridad de las redes, así como implementar medidas de protección efectivas.',
    topics: [
      'Fundamentos de Redes: introducción, topologías, modelos OSI y TCP/IP, protocolos IP/TCP/UDP/HTTP, dispositivos de red',
      'Seguridad en Redes: amenazas (virus, malware, hacking, phishing), vulnerabilidades, políticas de seguridad, gestión de riesgos',
      'Herramientas y Técnicas: Firewalls, IDS, IPS, cifrado SSL/TLS, pruebas de penetración',
      'Casos Prácticos y Tendencias: análisis de ataques reales, configuración de dispositivos, tendencias en IoT y Cloud',
    ],
  },
  {
    id: 2,
    code: 'DTIC-M2',
    name: 'Bases de Datos',
    hours: 64,
    syncHours: 40,
    asyncHours: 24,
    credits: 4,
    icon: '🗄️',
    summary:
      'Diseñar y comprender una base de datos aplicando adecuadamente los principios de normalización, el modelo entidad-relación y el diseño lógico para optimizar los procesos en las organizaciones en la resolución de problemas reales.',
    topics: [
      'Modelos de bases de datos',
      'Normalización y desnormalización de bases de datos',
      'Bases de datos distribuidas',
      'Optimización de consultas',
      'Tolerancia a fallos y recuperación',
      'Seguridad en bases de datos',
      'Almacenamiento y procesamiento de grandes volúmenes de datos (Big Data)',
      'Tendencias actuales en gestión de bases de datos',
    ],
  },
  {
    id: 3,
    code: 'DTIC-M3',
    name: 'Desarrollo de Software',
    hours: 64,
    syncHours: 40,
    asyncHours: 24,
    credits: 4,
    icon: '💻',
    summary:
      'Desarrollar aplicaciones eficientes y escalables con un enfoque en la calidad y la seguridad del software para enfrentar los desafíos del mundo laboral en el campo del desarrollo de software, contribuyendo a la innovación y la transformación digital.',
    topics: [
      'Introducción: lenguajes de programación, fundamentos, metodologías ágiles',
      'Diseño y Arquitectura: modelos de ciclo de vida, análisis de requisitos, diseño UML, prueba y calidad',
      'Desarrollo con Lenguajes Modernos: backend, integración de bases de datos, prácticas de codificación',
      'Despliegue y Mantenimiento: DevOps, CI/CD, gestión de versiones, monitoreo, proyecto integrador',
    ],
  },
  {
    id: 4,
    code: 'DTIC-M4',
    name: 'Inteligencia Artificial',
    hours: 64,
    syncHours: 40,
    asyncHours: 24,
    credits: 4,
    icon: '🤖',
    summary:
      'Capacitar a los estudiantes en los fundamentos y aplicaciones de la inteligencia artificial, brindando conocimientos sólidos y habilidades prácticas para su implementación en diversos campos para el desarrollo de investigaciones científico tecnológicas.',
    topics: [
      'Introducción a la Inteligencia Artificial',
      'Fundamentos de Machine Learning',
      'Tipos de aprendizaje: supervisado, no supervisado y por refuerzo',
      'Redes Neuronales y su estructura',
      'Aplicaciones Prácticas de IA',
      'Implicaciones éticas del uso de IA',
      'Desarrollo de proyecto',
    ],
  },
  {
    id: 5,
    code: 'DTIC-M5',
    name: 'Ciberseguridad',
    hours: 64,
    syncHours: 40,
    asyncHours: 24,
    credits: 4,
    icon: '🔒',
    summary:
      'Implementar controles de seguridad, gestionar identidades y accesos, y aplicar principios de cumplimiento normativo en entornos cloud considerando un programa de gobierno de ciberseguridad para prevenir ciberataques y responder ante riesgos de manera más rápida y eficiente.',
    topics: [
      'Gobierno de Ciberseguridad: fundamentos, gestión de riesgos, marcos de trabajo, modelos de madurez',
      'Seguridad en Sistemas: SO, hipervisores, criptografía, DevSecOps, malware, phishing, ransomware',
      'Seguridad en Infraestructuras de Red: componentes, defensa perimetral, defensa en profundidad',
      'Seguridad en Redes Inalámbricas: protocolos, control de acceso, componentes',
    ],
  },
  {
    id: 6,
    code: 'DTIC-M6',
    name: 'Internet de las Cosas',
    hours: 64,
    syncHours: 40,
    asyncHours: 24,
    credits: 4,
    icon: '📡',
    summary:
      'Diseñar e implementar soluciones basadas en una arquitectura IoT que integra desde la capa adquisición de datos, el transporte de datos, hasta la capa de análisis de datos y gestión de la información aplicados a diferentes necesidades de la región y el país.',
    topics: [
      'Arquitectura de Internet de las Cosas',
      'Capa física: sensores, dispositivos y microcontroladores',
      'Capa de comunicación: redes, protocolos e interfaces',
      'Capa de almacenamiento y capa de aplicaciones',
      'Proyecto de Internet de las Cosas (IoT)',
    ],
  },
];

export const methodology = [
  {
    title: 'Aprendizaje Basado en Proyectos (PBL)',
    description:
      'Los estudiantes realizarán proyectos prácticos desde la concepción hasta la implementación, experimentando con problemas reales y consolidando sus habilidades.',
    icon: '🏗️',
  },
  {
    title: 'Laboratorios Prácticos',
    description:
      'Sesiones prácticas donde los estudiantes aplicarán técnicas y herramientas modernas, reforzando el aprendizaje teórico con experiencia real.',
    icon: '🧪',
  },
  {
    title: 'Estudios de Caso',
    description:
      'Análisis de casos de estudio reales y simulados para aplicar principios teóricos en escenarios del mundo real, fomentando el análisis crítico.',
    icon: '🔍',
  },
  {
    title: 'Aprendizaje Colaborativo',
    description:
      'Trabajo en equipo mediante actividades grupales y proyectos colaborativos, compartiendo conocimientos y habilidades de manera articulada.',
    icon: '🤝',
  },
  {
    title: 'Sesiones de Asesoría y Tutorías',
    description:
      'Asesoría individual y grupal para apoyar a los participantes en la resolución de dudas y mejorar las habilidades técnicas.',
    icon: '🎯',
  },
  {
    title: 'Evaluación Continua y Retroalimentación',
    description:
      'Evaluaciones a través de tareas, proyectos y presentaciones para medir el progreso, con retroalimentación constante para mejorar el rendimiento.',
    icon: '📊',
  },
];

export const admissionDocs = [
  'Solicitud de inscripción dirigida al Decano de la Facultad o director de la Escuela de Postgrado',
  'Fotocopia autenticada o legalizada del Título Profesional o Grado de Bachiller',
  'Fotocopia simple del DNI',
  'Dos fotografías recientes de frente tamaño carné, a color y fondo blanco',
  'Recibo de pago por los derechos del Diplomado',
];

export const approvalRequirements = [
  'Mínimo del 80% de asistencia a clases',
  'Calificación aprobatoria mínima de 14 (sobre 20) en cada asignatura',
  'Toda evaluación con fracción ≥ 0.5 se redondea al entero superior en el promedio final',
];

export const certificationTypes = [
  'Diploma en "Tecnologías de la Información y Comunicación" al concluir satisfactoriamente el plan de estudios',
  'Certificado por cada módulo aprobado',
  'Certificado de participación en el diplomado (por uno o más módulos)',
];

export const financialInfo = {
  minParticipants: 35,
  costs: [
    {
      concept: 'Matrícula',
      amount: 200,
      description: 'Pago único al inicio del programa',
    },
    {
      concept: 'Costo por módulo',
      amount: 300,
      description: 'S/. 300.00 × 6 módulos',
    },
    {
      concept: 'Certificación',
      amount: 50,
      description: 'Por emisión del diploma al concluir',
    },
  ],
  platform: 'Google Meet',
};

export const ingresanteProfile = [
  'Título profesional o grado de bachiller en ingeniería, informática, computación, educación o campos afines',
  'Deseable experiencia previa en informática, sistemas o herramientas tecnológicas',
  'Capacidad para identificar y abordar problemas tecnológicos de manera eficiente',
  'Capacidad para colaborar de manera efectiva en equipos multidisciplinarios',
  'Disposición para buscar y proponer nuevas soluciones en procesos tecnológicos',
  'Compromiso con la integridad y la ética profesional en el uso de tecnologías',
];

export const teamResponsibles = [
  'Jaime C. Prieto Luna',
  'Nelly J. Ulloa Gallardo',
  'Ralph Miranda Castillo',
  'Aldo Alarcón Sucasaca',
  'Mario J. Ormachea Mejía',
  'Frank Arpita Salcedo',
  'Andy J. Cucho Cruz',
  'Nataly C. Miranda Mondragón',
];
