/*
 * Everything the page says, in both languages.
 *
 * English is the source language. Keys are the ones the previous site used
 * (data-i18n), so history stays searchable. Names of companies, schools,
 * products and technologies are not translated and live in `cv` below.
 */

export const LANGS = ["en", "it"] as const;
export type Lang = (typeof LANGS)[number];

const en = {
  "meta.title": "Alessandro Tornesello | Web Developer",
  "meta.description":
    "Alessandro Tornesello, Frontend Web Developer and Embedded Developer. Experience with Angular, Vue, Nuxt and Arduino, certifications and open source work.",
  "meta.ogDescription":
    "Frontend Web Developer and Embedded Developer. Experience, skills, certifications and open source contributions.",

  "a11y.skipLink": "Skip to content",
  "nav.label": "Sections",
  "nav.home": "Back to top",
  "nav.menu": "Sections menu",
  "theme.toLight": "Switch to light theme",
  "theme.toDark": "Switch to dark theme",
  "lang.label": "Language",

  "hero.label": "Introduction",
  "hero.status": "Currently <strong>Frontend Web Developer</strong> at Mind the app",
  "hero.greeting": "Hi! My name is",
  "hero.rolePrefix": "I'm",
  "hero.roleSr": "a Web Developer and Embedded Developer",
  "hero.contact": "Get in touch",
  "hero.technologies": "Technologies I use",

  "social.email": "Email",
  "social.github": "GitHub (opens in a new tab)",
  "social.linkedin": "LinkedIn (opens in a new tab)",

  "whoAmI.title": "Who am I",
  "whoAmI.intro":
    "Passionate and skilled software developer and a tireless self-learner who has built in-depth expertise in JavaScript, Vue, Nuxt, Angular, HTML5/CSS3 and Arduino.",
  "whoAmI.keySkills": "Key skills",
  "whoAmI.skillLanguages": "Programming languages: JavaScript, TypeScript, Python and Wiring",
  "whoAmI.skillFrameworks": "Frameworks: Vue 2+, Nuxt, Angular 8+",
  "whoAmI.skillWeb": "Web technologies: HTML5, CSS3",
  "whoAmI.skillEmbedded": "Embedded systems: Arduino",
  "whoAmI.skillElectronics": "Electronics: design and measurement",
  "whoAmI.outro":
    "I'm looking for opportunities to apply my passion for software development and embedded design, contributing to innovative and challenging projects. My mix of technical skills, creativity and problem-solving makes me a versatile professional, ready to take on new challenges.",

  "jobs.title": "Work experience",
  "jobs.present": "Present",
  "jobs.mindTheApp.role": "Frontend Web Developer",
  "jobs.mindTheApp.description":
    "Frontend design and development of management software and CMS web applications in Angular 8+ and Vue 2+.",
  "jobs.r00tstici.role": "Member",
  "jobs.r00tstici.description": "Cybersecurity training, focused on web application security.",
  "jobs.salentoRacing.role": "Electronic and Control Division Member",
  "jobs.salentoRacing.description":
    "Design of electronic circuits for automotive applications. Design and development of PLC software (Arduino and STM32) for automotive applications.",
  "jobs.links.role": "School-work programme | Hybrid mobile app developer",
  "jobs.links.description": "Design, development and presentation of a hybrid mobile app for tourism.",

  "education.title": "Education",
  "education.meucci.qualification":
    "Diploma in Computer Science and Telecommunications, Computer Science specialization",
  "education.meucci.description":
    "Final project: design, construction and programming of a robot, remotely controlled through a hybrid mobile app",

  "skills.title": "Skills",
  "skills.frontend": "Frontend",
  "skills.embedded": "Embedded",
  "skills.languagesAndData": "Languages and data",

  "tags.technologies": "Technologies",
  "tags.topics": "Topics",

  "certifications.title": "Certifications",
  "certifications.cloud": "Cloud Security Fundamentals",
  "certifications.network": "Network Security Fundamentals",
  "certifications.softStart": "Security Soft Start",
  "certifications.pet": "Preliminary English Test",
  "certifications.ccna": "CCNA Routing and Switching: Introduction to Networks",
  "certifications.ioe": "Introduction to the Internet of Everything",

  "contribs.title": "Contributions",
  "contribs.commit": "Commit",
  "contribs.destructiveFarm": "Exploit aggregator for attack-defense CTF competitions",
  "contribs.primeng": "The most complete UI component library for Angular",
  "contribs.faketec":
    "A low-cost nRF52 device with the same form factor as Heltec v2 and v3 boards, compatible with Meshtastic.",

  "extra.title": "Extra",
  "extra.cyberchallenge":
    "I took part in the training programme, where I learned the basics of cybersecurity and of Capture The Flag competitions",
  "extra.hackathon": "I have taken part in many hackathons and coding competitions",

  "footer.contacts": "Contact me or follow me on",
  "footer.rights": "All rights reserved | This site is made with",
  "footer.love": "love",
  "footer.by": "by Alessandro Tornesello",

  "notFound.title": "Page not found | Alessandro Tornesello",
  "notFound.heading": "Page not found",
  "notFound.text": "The address you opened doesn't exist or has moved.",
  "notFound.home": "Back to home",
};

export type Key = keyof typeof en;

const it: Record<Key, string> = {
  "meta.title": "Alessandro Tornesello | Web Developer",
  "meta.description":
    "Alessandro Tornesello, Frontend Web Developer ed Embedded Developer. Esperienza con Angular, Vue, Nuxt e Arduino, certificazioni e contributi open source.",
  "meta.ogDescription":
    "Frontend Web Developer ed Embedded Developer. Esperienza, competenze, certificazioni e contributi open source.",

  "a11y.skipLink": "Vai al contenuto",
  "nav.label": "Sezioni",
  "nav.home": "Torna all'inizio",
  "nav.menu": "Menu delle sezioni",
  "theme.toLight": "Passa al tema chiaro",
  "theme.toDark": "Passa al tema scuro",
  "lang.label": "Lingua",

  "hero.label": "Presentazione",
  "hero.status": "Attualmente <strong>Frontend Web Developer</strong> presso Mind the app",
  "hero.greeting": "Ciao! Mi chiamo",
  "hero.rolePrefix": "Sono un",
  "hero.roleSr": "Web Developer ed Embedded Developer",
  "hero.contact": "Contattami",
  "hero.technologies": "Tecnologie che uso",

  "social.email": "Email",
  "social.github": "GitHub (si apre in una nuova scheda)",
  "social.linkedin": "LinkedIn (si apre in una nuova scheda)",

  "whoAmI.title": "Chi sono",
  "whoAmI.intro":
    "Appassionato e competente sviluppatore software e un autodidatta instancabile che ha acquisito competenze approfondite in JavaScript, Vue, Nuxt, Angular, HTML5/CSS3 e Arduino.",
  "whoAmI.keySkills": "Competenze chiave",
  "whoAmI.skillLanguages": "Linguaggi di programmazione: JavaScript, TypeScript, Python e Wiring",
  "whoAmI.skillFrameworks": "Framework: Vue 2+, Nuxt, Angular 8+",
  "whoAmI.skillWeb": "Tecnologie web: HTML5, CSS3",
  "whoAmI.skillEmbedded": "Sistemi embedded: Arduino",
  "whoAmI.skillElectronics": "Elettronica: progettazione e misurazione",
  "whoAmI.outro":
    "Sono alla ricerca di opportunità che mi consentano di applicare la mia passione per lo sviluppo software e la progettazione embedded, contribuendo a progetti innovativi e sfidanti. La mia combinazione di competenze tecniche, creatività e capacità di problem-solving mi rende un professionista versatile e pronto ad affrontare nuove sfide.",

  "jobs.title": "Esperienza lavorativa",
  "jobs.present": "Presente",
  "jobs.mindTheApp.role": "Frontend Web Developer",
  "jobs.mindTheApp.description":
    "Progettazione e sviluppo lato frontend di applicativi web in ambito gestionale e CMS in Angular 8+ e Vue 2+.",
  "jobs.r00tstici.role": "Membro",
  "jobs.r00tstici.description":
    "Formazione nell'ambito della cybersecurity in particolare nell'ambito della sicurezza delle applicazioni web.",
  "jobs.salentoRacing.role": "Electronic and Control Division Member",
  "jobs.salentoRacing.description":
    "Progettazione di circuiti elettronici in ambito automotive. Progettazione e sviluppo di software per PLC (Arduino e STM32) in ambito automotive.",
  "jobs.links.role": "Alternanza scuola-lavoro | Sviluppatore applicazioni mobile ibride",
  "jobs.links.description": "Progettazione, sviluppo e presentazione di un'applicazione mobile ibrida per il turismo.",

  "education.title": "Formazione",
  "education.meucci.qualification": "Diploma in Informatica e Telecomunicazioni, specializzazione Informatica",
  "education.meucci.description":
    "Progetto d'esame: progettazione, costruzione e programmazione di un robot, controllabile da remoto tramite un'applicazione mobile ibrida",

  "skills.title": "Competenze",
  "skills.frontend": "Frontend",
  "skills.embedded": "Embedded",
  "skills.languagesAndData": "Linguaggi e dati",

  "tags.technologies": "Tecnologie",
  "tags.topics": "Argomenti",

  "certifications.title": "Certificazioni",
  "certifications.cloud": "Cloud Security Fundamentals",
  "certifications.network": "Network Security Fundamentals",
  "certifications.softStart": "Security Soft Start",
  "certifications.pet": "Preliminary English Test",
  "certifications.ccna": "CCNA Routing and Switching: Introduction to Networks",
  "certifications.ioe": "Introduzione a Internet of Everything",

  "contribs.title": "Contributi",
  "contribs.commit": "Commit",
  "contribs.destructiveFarm": "Aggregatore di exploit per competizioni CTF di tipo attacco e difesa",
  "contribs.primeng": "La più completa libreria di componenti UI per Angular",
  "contribs.faketec":
    "Un dispositivo nRF52 a basso costo con la stessa forma dei dispositivi Heltec v2 e v3, compatibile con Meshtastic.",

  "extra.title": "Extra",
  "extra.cyberchallenge":
    "Ho partecipato al programma di formazione, dove ho appreso le basi della sicurezza informatica e delle competizioni Capture The Flag",
  "extra.hackathon": "Ho avuto modo di partecipare a molteplici eventi e competizioni informatiche",

  "footer.contacts": "Contattami o seguimi su",
  "footer.rights": "Tutti i diritti riservati | Sito realizzato con",
  "footer.love": "amore",
  "footer.by": "da Alessandro Tornesello",

  "notFound.title": "Pagina non trovata | Alessandro Tornesello",
  "notFound.heading": "Pagina non trovata",
  "notFound.text": "L'indirizzo che hai aperto non esiste o è stato spostato.",
  "notFound.home": "Torna alla home",
};

const DICTIONARIES: Record<Lang, Record<Key, string>> = { en, it };

export const useT = (lang: Lang) => (key: Key) => DICTIONARIES[lang][key];

export const PATHS: Record<Lang, string> = { en: "/", it: "/it/" };
export const LOCALES: Record<Lang, string> = { en: "en_US", it: "it_IT" };

/** "2020-06" -> "Jun 2020" / "Giu. 2020", the previous site's house style. */
export function formatMonth(lang: Lang, yearMonth: string) {
  const [year, month] = yearMonth.split("-").map(Number);
  return new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" })
    .formatToParts(new Date(Date.UTC(year, month - 1)))
    .map(({ type, value }) => {
      if (type !== "month") return value;
      const name = value.replace(".", "");
      return name.charAt(0).toUpperCase() + name.slice(1) + (lang === "it" ? "." : "");
    })
    .join("");
}

/* ---- The CV: structure and the words that are the same in every language ---- */

export const LINKS = {
  email: "mailto:alessandro.tornesello99@gmail.com",
  github: "https://github.com/AleTornesello",
  linkedin: "https://www.linkedin.com/in/alessandro-tornesello/",
};

export type Section = { id: string; title: Key; hue: string };

export const SECTIONS: Section[] = [
  { id: "who-am-i", title: "whoAmI.title", hue: "is-about" },
  { id: "jobs", title: "jobs.title", hue: "is-work" },
  { id: "educations", title: "education.title", hue: "is-edu" },
  { id: "skills", title: "skills.title", hue: "is-skills" },
  { id: "certifications", title: "certifications.title", hue: "is-certs" },
  { id: "contribs", title: "contribs.title", hue: "is-contrib" },
  { id: "extra", title: "extra.title", hue: "is-extra" },
];

export const KEY_SKILLS: Key[] = [
  "whoAmI.skillLanguages",
  "whoAmI.skillFrameworks",
  "whoAmI.skillWeb",
  "whoAmI.skillEmbedded",
  "whoAmI.skillElectronics",
];

export type TimelineEntry = {
  from: string;
  to?: string | "present";
  role: Key;
  org: string;
  description: Key;
  tags?: string[];
};

export const JOBS: TimelineEntry[] = [
  {
    from: "2020-06", to: "present", role: "jobs.mindTheApp.role", org: "Mind the app Srl",
    description: "jobs.mindTheApp.description",
    tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Angular 8+", "Vue 2", "Vue 3", "Nuxt"],
  },
  {
    from: "2020-12", to: "2022-12", role: "jobs.r00tstici.role", org: "R00tstici",
    description: "jobs.r00tstici.description", tags: ["Python", "Cybersecurity"],
  },
  {
    from: "2018-10", to: "2020-02", role: "jobs.salentoRacing.role", org: "Salento Racing Team",
    description: "jobs.salentoRacing.description", tags: ["Arduino", "STM32", "Wiring/C++"],
  },
  {
    from: "2017-10", role: "jobs.links.role", org: "Links Management and Technology Spa",
    description: "jobs.links.description", tags: ["Ionic", "Angular.js", "Cordova"],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    from: "2013-09", to: "2018-05", role: "education.meucci.qualification",
    org: "Istituto d'Istruzione Superiore “Antonio Meucci”", description: "education.meucci.description",
  },
];

export const SKILL_GROUPS: { title: Key; tags: string[] }[] = [
  { title: "skills.frontend", tags: ["Angular", "JavaScript/TypeScript", "HTML5", "CSS3", "Vue 2/3", "Nuxt"] },
  { title: "skills.embedded", tags: ["Arduino", "STM32", "Wiring/C++"] },
  { title: "skills.languagesAndData", tags: ["Python", "SQL Server"] },
];

export type Cert = { date: string; name: Key; issuer: string; logo: string; tags?: string[] };

export const CERTIFICATIONS: Cert[] = [
  { date: "2023-05", name: "certifications.cloud", issuer: "Palo Alto Networks Cybersecurity Academy", logo: "paloalto.webp", tags: ["Cloud security", "Virtualization", "Cloud computing"] },
  { date: "2022-12", name: "certifications.network", issuer: "Palo Alto Networks Cybersecurity Academy", logo: "paloalto.webp", tags: ["Network devices", "Network security", "Mobile security"] },
  { date: "2022-11", name: "certifications.softStart", issuer: "ONstairs", logo: "onstairs.png", tags: ["Network security", "Web application security", "Cryptography"] },
  { date: "2018-07", name: "certifications.pet", issuer: "Cambridge University Press & Assessment", logo: "cambridge.webp" },
  { date: "2018-05", name: "certifications.ccna", issuer: "Cisco Networking Academy", logo: "ccna.webp", tags: ["Network devices", "Network technologies", "Device configuration"] },
  { date: "2018-02", name: "certifications.ioe", issuer: "Cisco Networking Academy", logo: "ccna.webp", tags: ["IoT"] },
];

export type Contribution = {
  name: string; description: Key; logo: string; darkLogo?: boolean;
  commit: { hash: string; message: string; url: string };
};

export const CONTRIBUTIONS: Contribution[] = [
  {
    name: "Destructive Farm", description: "contribs.destructiveFarm", logo: "destructive-farm.png", darkLogo: true,
    commit: { hash: "aa04071", message: "Add alias for spoit name (#23)", url: "https://github.com/DestructiveVoice/DestructiveFarm/commit/aa0407192e61970950b28c586a599f6a535139a4" },
  },
  {
    name: "PrimeNG", description: "contribs.primeng", logo: "primeng.webp",
    commit: { hash: "330c9b9", message: "fix(#16439): ignore meter items with value equal to zero", url: "https://github.com/primefaces/primeng/commit/330c9b9e80fd69185f6dcb06c4ffa94abdb351d3" },
  },
  {
    name: "FakeTec PCB", description: "contribs.faketec", logo: "meshtastic.png", darkLogo: true,
    commit: { hash: "7264c63", message: "feat: add gerbers for v3 panelized version", url: "https://github.com/gargomoma/fakeTec_pcb/pull/66/changes/7264c6351f6862855cce03d4953df4f6214cb175" },
  },
];

export const EXTRAS: { name: string; description: Key; logo: string }[] = [
  { name: "CyberChallenge.IT", description: "extra.cyberchallenge", logo: "ccit.png" },
  { name: "Hackathon", description: "extra.hackathon", logo: "hackathon.webp" },
];

export const TECH = [
  { name: "JavaScript", logo: "js.svg" },
  { name: "Angular", logo: "angular.svg" },
  { name: "Vue", logo: "vue.svg" },
  { name: "Python", logo: "python.svg" },
];
