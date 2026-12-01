import type {
  Locale,
  PortfolioLocaleContent,
  SocialLink,
} from '@/types/portfolio';

export const SHARED_SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'linkedin',
    label: 'LinkedIn (@santiago-jv)',
    href: 'https://www.linkedin.com/in/santiago-jv',
    iconClassName: 'fa-brands fa-linkedin-in',
  },
  {
    platform: 'github',
    label: 'GitHub (@santiago-jv)',
    href: 'https://github.com/santiago-jv',
    iconClassName: 'fa-brands fa-github',
  },
  {
    platform: 'x',
    label: 'X (@santiagojvtech)',
    href: 'https://x.com/santiagojvtech',
    iconClassName: 'fa-brands fa-x-twitter',
  },
  {
    platform: 'email',
    label: 'Email (contact@santiago-jv.tech)',
    href: 'mailto:contact@santiago-jv.tech',
    iconClassName: 'fa-regular fa-envelope',
  },
];

const FOOTER_SKILLS = [
  'NestJS',
  'Node.js',
  'TypeScript',
  'Java / Spring Boot',
  'Python',
  'Kotlin / Ktor',
  'React / Angular',
  'AWS / GCP',
  'PostgreSQL',
  'Redis / BullMQ',
  'Docker',
  'MCP / RAG',
  'Cloudflare',
  'Datadog',
];

export const PORTFOLIO_CONTENT: Record<Locale, PortfolioLocaleContent> = {
  en: {
    seo: {
      siteUrl: 'https://www.santiago-jv.tech/',
      title: 'Santiago Olayo | Senior Software Engineer',
      description:
        'Senior Software Engineer with 5+ years of experience building and improving products across backend development, cloud infrastructure, product analytics, and internal tools.',
      ogImage: '/images/og-image.svg',
      ogLocale: 'en_US',
    },
    header: {
      brandAriaLabel: 'Go to About section',
      drawerTitle: 'Navigation',
      openMenuAriaLabel: 'Open navigation menu',
      closeMenuAriaLabel: 'Close navigation menu',
      navLinks: [
        { label: 'About', href: '#about' },
        { label: 'Experience', href: '#experience' },
        { label: 'Work', href: '#projects' },
        { label: 'Integrations', href: '#integrations' },
        { label: 'MCP', href: '#mcp' },
        { label: 'Contact', href: '#contact' },
      ],
      resumeLabel: 'Resume',
      resumeHref: '/Santiago_Olayo_Villamil_CV_EN.pdf',
      resumeDownloadName: 'Santiago_Olayo_Villamil_CV_EN.pdf',
    },
    hero: {
      greeting: 'Hi, my name is',
      name: 'Santiago Olayo',
      role: 'Senior Software Engineer',
      summary:
        'Backend systems, cloud infrastructure, and AI workflows. 5+ years shipping products for global teams.',
      coreStackAriaLabel: 'Core focus areas',
      socialLinksAriaLabel: 'Social links',
      highlights: [
        'Applied AI & MCP',
        'Business Impact',
        'Product Metrics',
        'Observability',
        'Workflow Automation',
        'Cloud & Security',
      ],
      primaryCta: {
        label: 'Download CV',
        href: '/Santiago_Olayo_Villamil_CV_EN.pdf',
        download: 'Santiago_Olayo_Villamil_CV_EN.pdf',
        iconClassName: 'fa-solid fa-arrow-down-to-bracket',
      },
      secondaryCta: {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/santiago-jv',
        iconClassName: 'fa-brands fa-linkedin-in',
      },
      tertiaryCta: {
        label: 'Get in touch',
        href: '#contact',
        iconClassName: 'fa-regular fa-paper-plane',
      },
      socialLinks: SHARED_SOCIAL_LINKS,
    },
    experienceHeading: {
      number: '01.',
      title: 'Experience',
      subtitle: "Where I've Worked",
      description:
        'Partnering with product, ops, and finance to take features from idea to production.',
    },
    experiences: [
      {
        role: 'Full Stack & Backend Engineer',
        company: 'GoodRec',
        period: 'Jan 2025 – Present',
        location: 'Remote',
        highlights: [
          'Architected zero-downtime Firebase-to-PostgreSQL migration with live dual-database sync and backward compatibility across app versions.',
          'Built event-driven flows with AWS SNS, SQS & Dead Letter Queues (DLQ), Redis locks/BullMQ, real-time chat, and Stripe across AWS, GCP & Cloudflare.',
          'Automated internal workflows with MCP, RAG, and AI skills/plugins; monitor SLAs in Datadog and iterate with CleverTap & Metabase.',
        ],
        tech: ['NestJS', 'TypeScript', 'React', 'PostgreSQL', 'Redis / BullMQ', 'AWS / GCP', 'MCP / RAG', 'Datadog'],
      },
      {
        role: 'Backend Developer',
        company: 'Bolsiyo',
        period: 'Aug 2022 – Jan 2025',
        location: 'Remote',
        highlights: [
          'Built high-volume merchant backend services in Node.js, TypeScript, LoopBack 4, Spring Boot (Java/Kotlin), and Ktor.',
          'Integrated Nequi QR, Transfiya, Refácil bill payments, and Tusdatos.co KYC so merchants could offer more payment methods and grow sales.',
        ],
        tech: ['Node.js', 'LoopBack 4', 'Java / Spring Boot', 'Kotlin / Ktor', 'PostgreSQL', 'MongoDB', 'Docker'],
      },
      {
        role: 'Software Developer',
        company: 'Cooltivalo',
        period: 'Mar – May 2023',
        location: 'Remote',
        highlights: [
          'Built an e-learning and live video streaming platform on AWS for cultivation courses and user reviews.',
        ],
        tech: ['React', 'Node.js', 'MongoDB', 'AWS Lambda'],
      },
      {
        role: 'Full Stack Developer',
        company: '+COTAS Pet Shop',
        period: 'Jan – May 2022',
        location: 'Barranquilla',
        highlights: [
          'Built a veterinary grooming booking platform with real-time Google Maps courier tracking alongside a senior architect.',
        ],
        tech: ['React / Redux', 'Node.js', 'GraphQL', 'MySQL'],
      },
      {
        role: 'Backend Developer',
        company: 'Taxi Marino',
        period: 'Aug 2021',
        location: 'Santa Marta',
        highlights: [
          'Migrated a production Firebase database to a structured relational MySQL schema with full data integrity.',
        ],
        tech: ['Firebase', 'MySQL'],
      },
      {
        role: 'Full Stack Developer',
        company: 'SLS GROUPS',
        period: 'Jan – Jul 2021',
        location: 'Santa Marta',
        highlights: [
          'Developed a container logistics web app for inventory, accounting, payroll, file uploads, and role-based access.',
        ],
        tech: ['React', 'AWS Lambda', 'S3', 'MySQL'],
      },
    ],
    projectsHeading: {
      number: '02.',
      title: 'What I Work On',
      subtitle: 'Systems & Day-to-Day Engineering',
      description:
        'High-impact backend architecture, internal AI automation, and production reliability.',
    },
    projects: [
      {
        title: 'Backend & Migrations',
        description:
          'Scalable APIs in NestJS, Node.js, Java (Spring Boot), and Python with Redis locks/BullMQ and zero-downtime PostgreSQL & MongoDB migrations.',
        tech: ['NestJS', 'Java / Spring Boot', 'Python', 'PostgreSQL', 'Redis'],
        status: 'Core Focus',
        iconClassName: 'fa-solid fa-server',
      },
      {
        title: 'Applied AI & MCP Tooling',
        description:
          'Replacing manual internal work with MCP servers, RAG pipelines, team AI skills/plugins, and Cloudflare AI Gateway.',
        tech: ['MCP', 'RAG', 'Cloudflare', 'AI Skills'],
        status: 'Internal Tools',
        iconClassName: 'fa-solid fa-diagram-project',
      },
      {
        title: 'Observability & Analytics',
        description:
          'Production reliability with Datadog tracing and alerts, paired with CleverTap funnels and Metabase dashboards for product decisions.',
        tech: ['Datadog', 'CleverTap', 'Metabase', 'AWS'],
        status: 'Reliability & Data',
        iconClassName: 'fa-solid fa-chart-line',
      },
      {
        title: 'End-to-End Delivery',
        description:
          'Turning business problems into shipped web, mobile, and cloud features using Hexagonal Architecture, DDD, and AI-powered E2E tests.',
        tech: ['Hexagonal / DDD', 'SDD', 'CI/CD', 'E2E Testing'],
        status: 'Execution',
        iconClassName: 'fa-solid fa-layer-group',
      },
    ],
    contact: {
      heading: {
        number: '05.',
        title: 'Contact',
        subtitle: 'Get In Touch',
        description:
          'Want to chat about backend engineering, internal tools, or a project? Send me a note.',
      },
      introTitle: 'Links & Contact',
      formTitle: 'Send a Message',
      infoItems: [
        {
          iconClassName: 'fa-regular fa-envelope',
          label: 'Email',
          value: 'contact@santiago-jv.tech',
          copyValue: 'contact@santiago-jv.tech',
        },
        {
          iconClassName: 'fa-solid fa-terminal',
          label: 'MCP Server',
          value: 'mcp.santiago-jv.tech/mcp',
          copyValue: 'https://mcp.santiago-jv.tech/mcp',
        },
        {
          iconClassName: 'fa-brands fa-linkedin-in',
          label: 'LinkedIn',
          value: '/in/santiago-jv',
          href: 'https://www.linkedin.com/in/santiago-jv',
        },
        {
          iconClassName: 'fa-brands fa-x-twitter',
          label: 'X',
          value: '@santiagojvtech',
          href: 'https://x.com/santiagojvtech',
        },
        {
          iconClassName: 'fa-brands fa-github',
          label: 'GitHub',
          value: '/santiago-jv',
          href: 'https://github.com/santiago-jv',
        },
        {
          iconClassName: 'fa-regular fa-file-pdf',
          label: 'CV',
          value: 'Download PDF (EN)',
          href: '/Santiago_Olayo_Villamil_CV_EN.pdf',
          download: 'Santiago_Olayo_Villamil_CV_EN.pdf',
        },
      ],
      formLabels: {
        name: 'Name *',
        email: 'Email *',
        subject: 'Subject *',
        message: 'Message *',
        sending: 'Sending...',
        submit: 'Send Message',
        successMessage: "Message sent! I'll get back to you soon.",
        devPreviewMessage:
          'Validated locally (dev preview). Add RESEND_API_KEY in .env.local to send live emails.',
        rateLimitMessage: 'Too many messages sent recently. Please try again in a few minutes.',
        validationMessage: 'Please enter a valid email and at least 10 characters in your message.',
        errorMessage: 'Could not send your message right now. Copy my email on the left to reach me.',
        copyActionLabel: 'Copy',
        copiedLabel: 'Copied',
      },
    },
    footer: {
      brand: {
        name: '<santiago-jv/>',
        description:
          'Software Engineer working across backend development, cloud infrastructure, product analytics, and internal tools.',
      },
      sectionTitles: {
        navigation: 'Navigation',
        technologies: 'Technologies',
        connect: "Let's Connect",
      },
      quickLinks: [
        { label: 'About', href: '#about' },
        { label: 'Experience', href: '#experience' },
        { label: 'Work', href: '#projects' },
        { label: 'Integrations', href: '#integrations' },
        { label: 'MCP Docs', href: 'https://mcp.santiago-jv.tech/docs' },
        { label: 'Contact', href: '#contact' },
      ],
      skills: FOOTER_SKILLS,
      socialLinks: SHARED_SOCIAL_LINKS,
      email: 'contact@santiago-jv.tech',
      location: 'Colombia',
      sourceUrl: 'https://github.com/santiago-jv/santiago-jv',
      sourceLabel: 'View Source',
      rightsReserved: 'All rights reserved.',
      builtWith: 'Built with Astro & TypeScript',
      followAriaPrefix: 'Follow me on',
      version: 'v4.5.0',
    },
  },
  es: {
    seo: {
      siteUrl: 'https://www.santiago-jv.tech/',
      title: 'Santiago Olayo | Senior Software Engineer',
      description:
        'Senior Software Engineer con más de 5 años de experiencia construyendo y mejorando productos en desarrollo backend, infraestructura cloud, analítica de producto y herramientas internas.',
      ogImage: '/images/og-image.svg',
      ogLocale: 'es_CO',
    },
    header: {
      brandAriaLabel: 'Ir a la sección Sobre mí',
      drawerTitle: 'Navegación',
      openMenuAriaLabel: 'Abrir menú de navegación',
      closeMenuAriaLabel: 'Cerrar menú de navegación',
      navLinks: [
        { label: 'Sobre mí', href: '#about' },
        { label: 'Experiencia', href: '#experience' },
        { label: 'Trabajo', href: '#projects' },
        { label: 'Integraciones', href: '#integrations' },
        { label: 'MCP', href: '#mcp' },
        { label: 'Contacto', href: '#contact' },
      ],
      resumeLabel: 'Hoja de Vida',
      resumeHref: '/Santiago_Olayo_Villamil_CV_ES.pdf',
      resumeDownloadName: 'Santiago_Olayo_Villamil_CV_ES.pdf',
    },
    hero: {
      greeting: 'Hola, mi nombre es',
      name: 'Santiago Olayo',
      role: 'Senior Software Engineer',
      summary:
        'Sistemas backend, infraestructura cloud y flujos con IA. 5+ años escalando productos en equipos globales.',
      coreStackAriaLabel: 'Áreas clave de enfoque',
      socialLinksAriaLabel: 'Enlaces sociales',
      highlights: [
        'IA Aplicada & MCP',
        'Impacto en Negocio',
        'Métricas de Producto',
        'Observabilidad',
        'Automatización',
        'Seguridad & Cloud',
      ],
      primaryCta: {
        label: 'Descargar CV',
        href: '/Santiago_Olayo_Villamil_CV_ES.pdf',
        download: 'Santiago_Olayo_Villamil_CV_ES.pdf',
        iconClassName: 'fa-solid fa-arrow-down-to-bracket',
      },
      secondaryCta: {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/santiago-jv',
        iconClassName: 'fa-brands fa-linkedin-in',
      },
      tertiaryCta: {
        label: 'Contacto',
        href: '#contact',
        iconClassName: 'fa-regular fa-paper-plane',
      },
      socialLinks: SHARED_SOCIAL_LINKS,
    },
    experienceHeading: {
      number: '01.',
      title: 'Experiencia',
      subtitle: 'Dónde he trabajado',
      description:
        'De la idea a producción junto a producto, operaciones y finanzas.',
    },
    experiences: [
      {
        role: 'Full Stack & Backend Engineer',
        company: 'GoodRec',
        period: 'Ene 2025 – Actualidad',
        location: 'Remoto',
        highlights: [
          'Migración de Firebase a PostgreSQL con sincronización en vivo entre ambas bases de datos y retrocompatibilidad entre versiones de la app.',
          'Arquitectura orientada a eventos con AWS SNS, SQS y Dead Letter Queues (DLQ), Redis/BullMQ, chat en tiempo real y Stripe sobre AWS, GCP y Cloudflare.',
          'Automaticé procesos internos con MCP, RAG y skills/plugins de IA; monitoreo SLAs en Datadog e itero con CleverTap y Metabase.',
        ],
        tech: ['NestJS', 'TypeScript', 'React', 'PostgreSQL', 'Redis / BullMQ', 'AWS / GCP', 'MCP / RAG', 'Datadog'],
      },
      {
        role: 'Backend Developer',
        company: 'Bolsiyo',
        period: 'Ago 2022 – Ene 2025',
        location: 'Remoto',
        highlights: [
          'Construí servicios backend de alto tráfico con Node.js, TypeScript, LoopBack 4, Spring Boot (Java/Kotlin) y Ktor para comercios.',
          'Integré Nequi QR, Transfiya, pagos de facturas con Refácil y KYC con Tusdatos.co, ampliando métodos de pago y ventas.',
        ],
        tech: ['Node.js', 'LoopBack 4', 'Java / Spring Boot', 'Kotlin / Ktor', 'PostgreSQL', 'MongoDB', 'Docker'],
      },
      {
        role: 'Software Developer',
        company: 'Cooltivalo',
        period: 'Mar – May 2023',
        location: 'Remoto',
        highlights: [
          'Plataforma de e-learning y streaming de video en vivo sobre AWS para cursos de cultivo y reseñas.',
        ],
        tech: ['React', 'Node.js', 'MongoDB', 'AWS Lambda'],
      },
      {
        role: 'Full Stack Developer',
        company: '+COTAS Pet Shop',
        period: 'Ene – May 2022',
        location: 'Barranquilla',
        highlights: [
          'Sistema de agendamiento veterinario con seguimiento en vivo por Google Maps junto a un arquitecto senior.',
        ],
        tech: ['React / Redux', 'Node.js', 'GraphQL', 'MySQL'],
      },
      {
        role: 'Backend Developer',
        company: 'Taxi Marino',
        period: 'Ago 2021',
        location: 'Santa Marta',
        highlights: [
          'Migración integral de base de datos en producción de Firebase a un esquema relacional en MySQL.',
        ],
        tech: ['Firebase', 'MySQL'],
      },
      {
        role: 'Full Stack Developer',
        company: 'SLS GROUPS',
        period: 'Ene – Jul 2021',
        location: 'Santa Marta',
        highlights: [
          'App web para gestión de contenedores: inventario, contabilidad, pagos, carga de archivos y acceso por roles.',
        ],
        tech: ['React', 'AWS Lambda', 'S3', 'MySQL'],
      },
    ],
    projectsHeading: {
      number: '02.',
      title: 'En qué trabajo',
      subtitle: 'Sistemas e ingeniería del día a día',
      description:
        'Arquitectura backend, automatización con IA y confiabilidad en producción.',
    },
    projects: [
      {
        title: 'Backend y Migraciones',
        description:
          'APIs escalables en NestJS, Node.js, Java (Spring Boot) y Python con locks/BullMQ en Redis y migraciones seguras en PostgreSQL y MongoDB.',
        tech: ['NestJS', 'Java / Spring Boot', 'Python', 'PostgreSQL', 'Redis'],
        status: 'Foco Principal',
        iconClassName: 'fa-solid fa-server',
      },
      {
        title: 'IA Aplicada y MCP',
        description:
          'Reemplazo de tareas manuales con servidores MCP, RAG, skills/plugins de IA por área y Cloudflare AI Gateway.',
        tech: ['MCP', 'RAG', 'Cloudflare', 'AI Skills'],
        status: 'Herramientas Internas',
        iconClassName: 'fa-solid fa-diagram-project',
      },
      {
        title: 'Observabilidad y Analítica',
        description:
          'Estabilidad en producción con trazas y alertas en Datadog, más embudos en CleverTap y tableros SQL en Metabase.',
        tech: ['Datadog', 'CleverTap', 'Metabase', 'AWS'],
        status: 'Confiabilidad y Datos',
        iconClassName: 'fa-solid fa-chart-line',
      },
      {
        title: 'Entrega End-to-End',
        description:
          'De problemas de negocio a features en web, móvil y cloud usando Arquitectura Hexagonal, DDD y pruebas E2E con IA.',
        tech: ['Hexagonal / DDD', 'SDD', 'CI/CD', 'Testing E2E'],
        status: 'Ejecución',
        iconClassName: 'fa-solid fa-layer-group',
      },
    ],
    contact: {
      heading: {
        number: '05.',
        title: 'Contacto',
        subtitle: 'Hablemos',
        description:
          '¿Quieres conversar sobre ingeniería backend, IA o algún proyecto? Escríbeme.',
      },
      introTitle: 'Enlaces y Contacto',
      formTitle: 'Envía un mensaje',
      infoItems: [
        {
          iconClassName: 'fa-regular fa-envelope',
          label: 'Correo',
          value: 'contact@santiago-jv.tech',
          copyValue: 'contact@santiago-jv.tech',
        },
        {
          iconClassName: 'fa-solid fa-terminal',
          label: 'Servidor MCP',
          value: 'mcp.santiago-jv.tech/mcp',
          copyValue: 'https://mcp.santiago-jv.tech/mcp',
        },
        {
          iconClassName: 'fa-brands fa-linkedin-in',
          label: 'LinkedIn',
          value: '/in/santiago-jv',
          href: 'https://www.linkedin.com/in/santiago-jv',
        },
        {
          iconClassName: 'fa-brands fa-x-twitter',
          label: 'X',
          value: '@santiagojvtech',
          href: 'https://x.com/santiagojvtech',
        },
        {
          iconClassName: 'fa-brands fa-github',
          label: 'GitHub',
          value: '/santiago-jv',
          href: 'https://github.com/santiago-jv',
        },
        {
          iconClassName: 'fa-regular fa-file-pdf',
          label: 'Hoja de Vida',
          value: 'Descargar PDF (ES)',
          href: '/Santiago_Olayo_Villamil_CV_ES.pdf',
          download: 'Santiago_Olayo_Villamil_CV_ES.pdf',
        },
      ],
      formLabels: {
        name: 'Nombre *',
        email: 'Correo *',
        subject: 'Asunto *',
        message: 'Mensaje *',
        sending: 'Enviando...',
        submit: 'Enviar mensaje',
        successMessage: '¡Mensaje enviado! Te responderé pronto.',
        devPreviewMessage:
          'Validado en local (modo preview). Agrega RESEND_API_KEY en .env.local para envío real.',
        rateLimitMessage: 'Demasiados intentos recientes. Intenta nuevamente en unos minutos.',
        validationMessage: 'Ingresa un correo válido y un mensaje de al menos 10 caracteres.',
        errorMessage: 'No se pudo enviar en este momento. Puedes copiar mi correo a la izquierda.',
        copyActionLabel: 'Copiar',
        copiedLabel: 'Copiado',
      },
    },
    footer: {
      brand: {
        name: '<santiago-jv/>',
        description:
          'Ingeniero de Software trabajando en desarrollo backend, infraestructura cloud, analítica de producto y herramientas internas.',
      },
      sectionTitles: {
        navigation: 'Navegación',
        technologies: 'Tecnologías',
        connect: 'Conectemos',
      },
      quickLinks: [
        { label: 'Sobre mí', href: '#about' },
        { label: 'Experiencia', href: '#experience' },
        { label: 'Trabajo', href: '#projects' },
        { label: 'Integraciones', href: '#integrations' },
        { label: 'Docs MCP', href: 'https://mcp.santiago-jv.tech/docs' },
        { label: 'Contacto', href: '#contact' },
      ],
      skills: FOOTER_SKILLS,
      socialLinks: SHARED_SOCIAL_LINKS,
      email: 'contact@santiago-jv.tech',
      location: 'Colombia',
      sourceUrl: 'https://github.com/santiago-jv/santiago-jv',
      sourceLabel: 'Ver código',
      rightsReserved: 'Todos los derechos reservados.',
      builtWith: 'Construido con Astro y TypeScript',
      followAriaPrefix: 'Sígueme en',
      version: 'v4.5.0',
    },
  },
};

export const SEO = PORTFOLIO_CONTENT.en.seo;
export const NAVIGATION_LINKS = PORTFOLIO_CONTENT.en.header.navLinks;
export const HERO_CONTENT = PORTFOLIO_CONTENT.en.hero;
export const EXPERIENCE_HEADING = PORTFOLIO_CONTENT.en.experienceHeading;
export const EXPERIENCES = PORTFOLIO_CONTENT.en.experiences;
export const PROJECTS_HEADING = PORTFOLIO_CONTENT.en.projectsHeading;
export const PROJECTS = PORTFOLIO_CONTENT.en.projects;
export const CONTACT_CONTENT = PORTFOLIO_CONTENT.en.contact;
export const FOOTER_CONTENT = PORTFOLIO_CONTENT.en.footer;
