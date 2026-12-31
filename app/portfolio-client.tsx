"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Language = "es" | "en";

const EMAIL = "andrescefe@gmail.com";
const GITHUB = "https://github.com/amceferino";
const LINKEDIN = "https://www.linkedin.com/in/andresceferino/";
const SECTIONS = ["projects", "experience", "skills", "contact"];

const skillGroups = [
  ["Python", "Django", "DRF", "FastAPI", "Flask", "PHP", "CodeIgniter", "REST", "WebSockets", "Celery"],
  ["Kotlin", "Android", "Jetpack Compose", "KMP", "Coroutines", "Flow", "Room"],
  ["Vue 3", "TypeScript", "JavaScript", "Pinia", "Tailwind CSS", "Angular"],
  ["LLMs", "RAG", "MCP", "Claude API", "OpenAI API", "Amazon Bedrock", "Claude Code", "Codex", "OpenSpec"],
  ["PostgreSQL", "MySQL", "Redis", "Docker", "AWS", "Fly.io", "CI/CD"],
  ["Clean Architecture", "System Design", "MVVM", "SOLID", "Multi-tenant"],
];

const certifications = [
  "Kotlin Multiplatform Development",
  "Exploring Ktor with Kotlin Multiplatform and Compose",
  "Kotlin Essential Training: Functions, Collections, and I/O",
  "Kotlin Essential Training: Object-Oriented and Async Code",
  "Shaping up with Angular.js",
];

const content = {
  es: {
    nav: ["Proyectos", "Experiencia", "Habilidades", "Contacto"],
    menu: "Menú",
    close: "Cerrar",
    switchLabel: "Switch to English",
    location: "Pereira, Colombia · Remoto",
    role: "Senior Software Engineer · Full Stack, Android e IA",
    intro:
      "Ingeniero de software con más de 10 años construyendo productos en producción, especializado en arquitectura, sistemas escalables y desarrollo potenciado por IA.",
    contactCta: "Escríbeme",
    portraitAlt: "Retrato de Andrés Ceferino",
    facts: [["10+ años", "Software en producción"], ["FinTech y HealthTech", "Sectores actuales"], ["Remoto", "LATAM y equipos internacionales"]],
    projectsTitle: "Proyectos destacados",
    visit: "Ver producto",
    projects: [
      {
        title: "PediatricCore · Mente Pediatra",
        status: "En línea",
        summary: "Plataforma de atención pediátrica digital.",
        points: [
          "Chat en tiempo real entre familias y pediatras con WebSockets, asignación por disponibilidad y turnos, y asistencia con IA (Amazon Bedrock).",
          "Historia pediátrica, suscripciones, pagos y liquidación a pediatras con Wompi, y notificaciones por WhatsApp, correo y web push.",
        ],
        stack: "Django · DRF · Channels · Celery · PostgreSQL · Redis · Vue 3 · TypeScript · AWS · Docker · Fly.io",
        link: "https://mentepediatrapp.com",
      },
      {
        title: "TramaCita",
        status: "En desarrollo",
        summary: "SaaS multiempresa de agendamiento para salones, barberías y centros estéticos.",
        points: [
          "Reservas en tiempo real protegidas contra cruces, CRM, bandeja de conversaciones con relevo humano, analítica y roles con aislamiento por empresa.",
          "Asistente de IA con herramientas controladas sobre Amazon Bedrock e integración con WhatsApp en entorno de pruebas.",
        ],
        stack: "Django · DRF · Channels · Celery · PostgreSQL · Redis · Vue 3 · TypeScript · Amazon Bedrock · Docker",
        link: null,
      },
    ],
    experienceTitle: "Experiencia",
    jobs: [
      { role: "Ingeniero de software · Fintech de pagos (MovilPay)", company: "Movilservicios", period: "ago 2026 – actualidad", points: ["Billetera móvil y procesador de pagos: saldos, cobros con QR, pagos y dispersiones.", "Integración con proveedores de pago y bancos (Bre-B, Bancolombia, PSE) con una arquitectura extensible.", "Ledger, conciliación, idempotencia, webhooks y controles de seguridad y auditoría.", "Backend en PHP 8 / CodeIgniter 4 y portal web en Vue 3."] },
      { role: "Ingeniero sénior full stack / Android", company: "Autolab", period: "oct 2021 – jun 2026", points: ["Aplicaciones Android en producción con Kotlin, Jetpack Compose, XML y MVVM.", "APIs REST en Python con Django y Flask.", "Flujos sin conexión con Coroutines, WorkManager y sincronización en segundo plano.", "Procesamiento multimedia con AWS S3, compresión de imagen y video e integraciones OCR.", "Decisiones de arquitectura, rendimiento y migración gradual a Compose."] },
      { role: "Desarrollador de software", company: "Codeweb", period: "feb 2020 – ene 2022", points: ["Aplicaciones web y APIs REST con Django y Vue.js en entornos Linux y SQL.", "Mejoras de mantenibilidad y rendimiento en flujos de negocio."] },
      { role: "Desarrollador semisénior", company: "Movilservicios", period: "abr 2019 – ene 2020", points: ["Análisis de requisitos y diseño técnico para soluciones PHP, Angular y móviles.", "Integración de servicios REST y SOAP para aplicaciones nativas e híbridas."] },
      { role: "Desarrollador de software", company: "Comred", period: "jun 2016 – abr 2019", points: ["Sistemas web PHP/Angular, aplicaciones móviles e integraciones de API.", "Modernización de sistemas heredados y resolución de problemas en producción."] },
      { role: "Asistente de ingeniería", company: "Casa de Software Prosof", period: "jul 2013 – jun 2016", points: ["Soporte, mantenimiento, depuración y documentación de software."] },
    ],
    skillsTitle: "Habilidades",
    skillNames: ["Backend", "Móvil", "Frontend", "Inteligencia artificial", "Datos y nube", "Arquitectura"],
    methodTitle: "Cómo trabajo con IA",
    method: [
      ["Spec-Driven Development", "Especificaciones y tareas con OpenSpec antes de implementar."],
      ["Harness Engineering", "Arnés de agentes: reglas, herramientas y controles de calidad."],
      ["Contexto y evaluaciones", "Gestión de contexto y validación con evaluaciones."],
    ],
    educationTitle: "Formación",
    education: [["Ingeniería de sistemas", "UNAD Colombia"], ["Técnico en programación de software", "SENA · 2013 – 2014"], ["Tecnología en Mercadeo y Ventas", "Corporación de Estudios Tecnológicos del Norte del Valle"]],
    certificationsTitle: "Certificaciones",
    languages: "Idiomas: español nativo · inglés A2",
    contactTitle: "Hablemos de tu proyecto o equipo",
    contactText: "Disponible para trabajo remoto en LATAM y equipos internacionales.",
  },
  en: {
    nav: ["Projects", "Experience", "Skills", "Contact"],
    menu: "Menu",
    close: "Close",
    switchLabel: "Cambiar a español",
    location: "Pereira, Colombia · Remote",
    role: "Senior Software Engineer · Full Stack, Android & AI",
    intro:
      "Software engineer with 10+ years building production products, specialized in architecture, scalable systems and AI-powered development.",
    contactCta: "Get in touch",
    portraitAlt: "Portrait of Andrés Ceferino",
    facts: [["10+ years", "Production software"], ["FinTech & HealthTech", "Current domains"], ["Remote", "LATAM and international teams"]],
    projectsTitle: "Featured projects",
    visit: "Visit product",
    projects: [
      {
        title: "PediatricCore · Mente Pediatra",
        status: "Live",
        summary: "Digital pediatric care platform.",
        points: [
          "Real-time chat between families and pediatricians over WebSockets, assignment by availability and shifts, and AI assistance (Amazon Bedrock).",
          "Pediatric records, subscriptions, payments and pediatrician payouts with Wompi, plus WhatsApp, email and web push notifications.",
        ],
        stack: "Django · DRF · Channels · Celery · PostgreSQL · Redis · Vue 3 · TypeScript · AWS · Docker · Fly.io",
        link: "https://mentepediatrapp.com",
      },
      {
        title: "TramaCita",
        status: "In development",
        summary: "Multi-tenant scheduling SaaS for salons, barbershops and beauty centers.",
        points: [
          "Real-time booking protected against overlaps, CRM, conversation inbox with human handoff, analytics and tenant-isolated roles.",
          "AI assistant with controlled tools on Amazon Bedrock and WhatsApp integration in a test environment.",
        ],
        stack: "Django · DRF · Channels · Celery · PostgreSQL · Redis · Vue 3 · TypeScript · Amazon Bedrock · Docker",
        link: null,
      },
    ],
    experienceTitle: "Experience",
    jobs: [
      { role: "Software engineer · Payments fintech (MovilPay)", company: "Movilservicios", period: "Aug 2026 – present", points: ["Mobile wallet and payment processor: balances, QR collections, payments and payouts.", "Integration with payment providers and banks (Bre-B, Bancolombia, PSE) on an extensible architecture.", "Ledger, reconciliation, idempotency, webhooks, security and audit controls.", "Backend in PHP 8 / CodeIgniter 4 and web portal in Vue 3."] },
      { role: "Senior full stack / Android engineer", company: "Autolab", period: "Oct 2021 – Jun 2026", points: ["Production Android apps with Kotlin, Jetpack Compose, XML and MVVM.", "REST APIs in Python with Django and Flask.", "Offline flows with Coroutines, WorkManager and background sync.", "Media processing with AWS S3, image and video compression and OCR integrations.", "Architecture and performance decisions, and gradual migration to Compose."] },
      { role: "Software developer", company: "Codeweb", period: "Feb 2020 – Jan 2022", points: ["Web apps and REST APIs with Django and Vue.js on Linux and SQL.", "Improved maintainability and performance of business flows."] },
      { role: "Semi-senior developer", company: "Movilservicios", period: "Apr 2019 – Jan 2020", points: ["Requirements analysis and technical design for PHP, Angular and mobile solutions.", "REST and SOAP integrations for native and hybrid apps."] },
      { role: "Software developer", company: "Comred", period: "Jun 2016 – Apr 2019", points: ["PHP/Angular web systems, mobile apps and API integrations.", "Legacy modernization and production troubleshooting."] },
      { role: "Engineering assistant", company: "Casa de Software Prosof", period: "Jul 2013 – Jun 2016", points: ["Software support, maintenance, debugging and documentation."] },
    ],
    skillsTitle: "Skills",
    skillNames: ["Backend", "Mobile", "Frontend", "Artificial intelligence", "Data & cloud", "Architecture"],
    methodTitle: "How I work with AI",
    method: [
      ["Spec-Driven Development", "Specs and tasks with OpenSpec before implementing."],
      ["Harness Engineering", "Agent harness: rules, tools and quality controls."],
      ["Context and evaluations", "Context management and validation with evals."],
    ],
    educationTitle: "Education",
    education: [["Systems engineering", "UNAD Colombia"], ["Software programming technician", "SENA · 2013 – 2014"], ["Marketing and Sales technology degree", "Corporación de Estudios Tecnológicos del Norte del Valle"]],
    certificationsTitle: "Certifications",
    languages: "Languages: Spanish (native) · English (A2)",
    contactTitle: "Let’s talk about your project or team",
    contactText: "Available for remote work in LATAM and international teams.",
  },
} as const;

export default function PortfolioClient() {
  const [language, setLanguage] = useState<Language>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top">Andrés Ceferino</a>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? t.close : t.menu}
        </button>
        <nav id="main-nav" className={menuOpen ? "nav-open" : ""} aria-label="Main">
          {t.nav.map((item, index) => <a key={item} href={`#${SECTIONS[index]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <button className="language-toggle" onClick={() => setLanguage(language === "es" ? "en" : "es")} aria-label={t.switchLabel}>
            {language === "es" ? "EN" : "ES"}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="location">{t.location}</p>
            <h1>Andrés Mauricio Ceferino Arango</h1>
            <p className="role">{t.role}</p>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">{t.contactCta}</a>
              <a className="button" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="button" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
          <div className="portrait">
            <Image src="profile.jpg" alt={t.portraitAlt} width={900} height={600} priority unoptimized />
          </div>
        </section>

        <ul className="facts">
          {t.facts.map(([value, label]) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
        </ul>

        <section className="section" id="projects">
          <h2>{t.projectsTitle}</h2>
          <div className="project-grid">
            {t.projects.map((project) => (
              <article className="card project-card" key={project.title}>
                <span className="badge">{project.status}</span>
                <h3>{project.title}</h3>
                <p className="summary">{project.summary}</p>
                <ul className="bullets">{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <p className="stack">{project.stack}</p>
                {project.link && <a className="card-link" href={project.link} target="_blank" rel="noreferrer">{t.visit} ↗</a>}
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <h2>{t.experienceTitle}</h2>
          <ol className="timeline">
            {t.jobs.map((job) => (
              <li key={job.period}>
                <div className="job-meta"><span>{job.period}</span><strong>{job.company}</strong></div>
                <div>
                  <h3>{job.role}</h3>
                  <ul className="bullets">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" id="skills">
          <h2>{t.skillsTitle}</h2>
          <div className="skill-grid">
            {skillGroups.map((skills, index) => (
              <div className="card" key={t.skillNames[index]}>
                <h3>{t.skillNames[index]}</h3>
                <ul className="chips">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>{t.methodTitle}</h2>
          <div className="method-grid">
            {t.method.map(([title, text]) => <div className="method" key={title}><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </section>

        <section className="section education">
          <div>
            <h2>{t.educationTitle}</h2>
            <ul className="plain">{t.education.map(([title, place]) => <li key={title}><strong>{title}</strong><span>{place}</span></li>)}</ul>
            <p className="languages">{t.languages}</p>
          </div>
          <div>
            <h2>{t.certificationsTitle}</h2>
            <ul className="bullets">{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <a className="button button-primary" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </section>
      </main>

      <footer>
        <span>© 2026 Andrés Ceferino</span>
        <span><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a><a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a></span>
      </footer>
    </div>
  );
}
