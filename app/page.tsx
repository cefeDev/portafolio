"use client";

import { useState } from "react";
import Image from "next/image";

type Language = "es" | "en";

const content = {
  es: {
    nav: ["Inicio", "Trabajo", "Proceso", "Contacto"],
    available: "Portafolio personal · 2026",
    eyebrow: "Software developer · Bogotá, Colombia",
    title: "Código claro para problemas reales.",
    intro:
      "Diseño y desarrollo experiencias web y móviles con una obsesión simple: convertir problemas complejos en herramientas que la gente disfruta usar.",
    primary: "Explorar proyectos",
    secondary: "GitHub",
    metricOne: "Backend · APIs",
    metricTwo: "Frontend · Mobile",
    metricThree: "IA aplicada · RAG",
    workEyebrow: "01 / Portfolio",
    workTitle: "Productos que he construido y sigo explorando.",
    workIntro:
      "Una selección de sistemas, interfaces y experimentos donde producto, diseño y tecnología se encuentran.",
    projects: [
      { number: "01", title: "MentePediatrApp", text: "Plataforma web enfocada en el ecosistema pediátrico, construida para convertir conocimiento y flujos clínicos en una experiencia digital clara.", tags: "Web · Backend · IA aplicada", link: "https://mentepediatrapp.com", linkLabel: "Ver producto ↗", repoLink: "https://github.com/cefeDev/pediatricCore", repoLabel: "Ver código" },
      { number: "02", title: "Beauty Salon", text: "Sistema de gestión para salones con fichas técnicas, diagnóstico, recomendaciones y una experiencia móvil guiada.", tags: "Django · PostgreSQL · Vue · Android", link: "https://github.com/amceferino/beauty_salon_core", linkLabel: "Ver código ↗", repoLink: null, repoLabel: null },
      { number: "03", title: "Auction App", text: "Aplicación Android centrada en subastas, estados en tiempo real y una interfaz Compose rápida para explorar oportunidades.", tags: "Kotlin · Jetpack Compose · Android", link: "https://github.com/cefeDev/auction", linkLabel: "Ver código ↗", repoLink: null, repoLabel: null },
    ],
    processEyebrow: "02 / Approach",
    processTitle: "Investigar. Construir. Mejorar.",
    process: [
      ["01", "Entender", "Alineamos el problema, las restricciones y la medida real de éxito."],
      ["02", "Dar forma", "Convertimos la idea en un flujo pequeño, visible y fácil de validar."],
      ["03", "Construir", "Entrego software mantenible, con decisiones documentadas y espacio para crecer."],
    ],
    skillsEyebrow: "03 / Stack",
    skillsTitle: "Herramientas para pensar y hacer.",
    skills: ["Python / Django / DRF", "Vue 3 / Pinia / Tailwind", "Kotlin / Jetpack Compose", "PostgreSQL / Redis / Docker", "APIs / RAG / IA aplicada"],
    aboutEyebrow: "04 / About",
    aboutTitle: "Curioso por naturaleza, pragmático por oficio.",
    aboutText:
      "Me muevo entre producto, diseño y código. Me interesa entender el porqué antes de tocar el cómo, y dejar cada proyecto más claro de lo que lo encontré.",
    contactEyebrow: "05 / Contact",
    contactTitle: "Siempre abierto a una buena conversación técnica.",
    contactText: "Si quieres hablar de software, producto o una idea que estás intentando aterrizar, puedes encontrarme aquí.",
    email: "Enviar email",
    footer: "Hecho con intención · 2026",
  },
  en: {
    nav: ["Home", "Work", "Process", "Contact"],
    available: "Personal portfolio · 2026",
    eyebrow: "Software developer · Bogotá, Colombia",
    title: "Clear code for real problems.",
    intro:
      "I design and develop web and mobile experiences with one simple obsession: turning complex problems into tools people enjoy using.",
    primary: "Explore projects",
    secondary: "GitHub",
    metricOne: "Backend · APIs",
    metricTwo: "Frontend · Mobile",
    metricThree: "Applied AI · RAG",
    workEyebrow: "01 / Portfolio",
    workTitle: "Products I’ve built and keep exploring.",
    workIntro:
      "A selection of systems, interfaces and experiments where product, design and technology meet.",
    projects: [
      { number: "01", title: "MentePediatrApp", text: "A web platform focused on the pediatric ecosystem, turning knowledge and clinical flows into a clear digital experience.", tags: "Web · Backend · Applied AI", link: "https://mentepediatrapp.com", linkLabel: "View product ↗", repoLink: "https://github.com/cefeDev/pediatricCore", repoLabel: "View code" },
      { number: "02", title: "Beauty Salon", text: "A salon management system with technical records, diagnosis, recommendations and a guided mobile experience.", tags: "Django · PostgreSQL · Vue · Android", link: "https://github.com/amceferino/beauty_salon_core", linkLabel: "View code ↗", repoLink: null, repoLabel: null },
      { number: "03", title: "Auction App", text: "An Android auction app focused on live states and a fast Compose interface for exploring opportunities.", tags: "Kotlin · Jetpack Compose · Android", link: "https://github.com/cefeDev/auction", linkLabel: "View code ↗", repoLink: null, repoLabel: null },
    ],
    processEyebrow: "02 / Approach",
    processTitle: "Research. Build. Improve.",
    process: [
      ["01", "Understand", "We align on the problem, constraints and the real measure of success."],
      ["02", "Shape", "We turn the idea into a small, visible flow that is easy to validate."],
      ["03", "Build", "I ship maintainable software, documented decisions and room to grow."],
    ],
    skillsEyebrow: "03 / Stack",
    skillsTitle: "Tools for thinking and making.",
    skills: ["Python / Django / DRF", "Vue 3 / Pinia / Tailwind", "Kotlin / Jetpack Compose", "PostgreSQL / Redis / Docker", "APIs / RAG / applied AI"],
    aboutEyebrow: "04 / About",
    aboutTitle: "Naturally curious, pragmatically trained.",
    aboutText:
      "I move between product, design and code. I like understanding the why before touching the how, and leaving every project clearer than I found it.",
    contactEyebrow: "05 / Contact",
    contactTitle: "Always open to a good technical conversation.",
    contactText: "If you want to talk software, product or an idea you’re trying to shape, you can find me here.",
    email: "Send an email",
    footer: "Made with intention · 2026",
  },
} as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[language];

  const toggleLanguage = () => setLanguage((current) => (current === "es" ? "en" : "es"));
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="site-shell">
        <header className="site-header">
          <a className="wordmark" href="#top" aria-label="AM homepage"><span>am</span><i>.</i></a>
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="sr-only">Menu</span> {menuOpen ? "Close" : "Menu"}
          </button>
          <nav id="main-nav" className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
            {t.nav.map((item, index) => <a key={item} href={["#top", "#work", "#process", "#contact"][index]} onClick={closeMenu}>{item}</a>)}
            <button className="language-toggle" onClick={toggleLanguage} aria-label="Change language">{language === "es" ? "EN" : "ES"} <span>↗</span></button>
          </nav>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <div className="status-line"><span className="status-dot" /> {t.available}</div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.title}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions"><a className="button button-dark" href="#contact">{t.primary} <span>↗</span></a><a className="text-link" href="https://github.com/amceferino" target="_blank" rel="noreferrer">{t.secondary} <span>↗</span></a></div>
          </div>
          <div className="hero-portrait"><div className="portrait-grid" aria-hidden="true" /><Image src="/profile.jpg" alt="Retrato de AM, software developer" width={900} height={600} priority unoptimized sizes="(max-width: 760px) 76vw, 33vw" /><div className="portrait-label">AM / DEV</div><div className="portrait-index">[ 01 ]</div></div>
        </section>

        <div className="metrics" aria-label="Areas of work"><span>{t.metricOne}</span><span>{t.metricTwo}</span><span>{t.metricThree}</span></div>

        <section className="section work-section" id="work">
          <div className="section-heading"><div><p className="eyebrow">{t.workEyebrow}</p><h2>{t.workTitle}</h2></div><p className="section-intro">{t.workIntro}</p></div>
          <div className="project-grid">{t.projects.map((project) => <article className="project-card" key={project.number}><div className="project-top"><span className="project-number">{project.number}</span><span className="project-arrow">↗</span></div><h3>{project.title}</h3><p>{project.text}</p><div className="project-tags">{project.tags}</div><div className="project-links"><a href={project.link} target="_blank" rel="noreferrer">{project.linkLabel}</a>{project.repoLink && <a className="repo-link" href={project.repoLink} target="_blank" rel="noreferrer">{project.repoLabel} ↗</a>}</div></article>)}</div>
        </section>

        <section className="section process-section" id="process">
          <div className="section-heading"><div><p className="eyebrow">{t.processEyebrow}</p><h2>{t.processTitle}</h2></div></div>
          <div className="process-list">{t.process.map(([number, title, text]) => <article className="process-item" key={number}><span className="project-number">{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </section>

        <section className="section skills-section"><div className="section-heading"><div><p className="eyebrow">{t.skillsEyebrow}</p><h2>{t.skillsTitle}</h2></div></div><div className="skills-list">{t.skills.map((skill, index) => <div className="skill-line" key={skill}><span>0{index + 1}</span><strong>{skill}</strong><i>↗</i></div>)}</div></section>

        <section className="about-section"><div className="about-stamp" aria-hidden="true">AM<br /><span>✳</span><br />DEV</div><div className="about-copy"><p className="eyebrow">{t.aboutEyebrow}</p><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p></div></section>

        <section className="contact-section" id="contact"><p className="eyebrow">{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p><a className="button button-light" href="mailto:hello@amceferino.dev">{t.email} <span>↗</span></a></section>

        <footer><span className="wordmark"><span>am</span><i>.</i></span><span>{t.footer}</span><a href="https://github.com/amceferino" target="_blank" rel="noreferrer">GitHub ↗</a></footer>
      </div>
    </main>
  );
}
