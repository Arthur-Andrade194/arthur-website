const translations = {
  en: {
    brand: "Arthur A. West", navAbout: "About", navWork: "Projects", navContact: "Contact",
    eyebrow: "COMPLIANCE · AUDIT · GOVERNANCE", heroTitle: "Arthur A. West",
    heroText: "I’m a compliance professional with experience in insurance, Australian regulatory obligations, data protection (CIPP/E), and internal controls.", viewWork: "Explore my work", getInTouch: "Get in touch", location: "Based in Madrid", photoHint: "Add your photo as <b>photo.jpg</b>",
    aboutLabel: "ABOUT", credentialsTitle: "Certification", referenceTitle: "Reference", referenceRole: "Former manager", referenceLink: "Read the full letter (PDF)", aboutLead: "Good governance should help people do their best work. I bring structure, clarity, and a human perspective to compliance and audit.",
    workEyebrow: "IDEAS MADE TANGIBLE", workTitle: "Projects", workIntro: "A few projects, tools, and points of view I’m building and sharing.", projectType1: "TOOL · COMPLIANCE", projectTypeAssistant: "ASSISTANT · COMPLIANCE", projectAssistant: "Compliance Assistant | Ask the regulation.", projectDescAssistant: "AI-powered answers based on the official EU text. Currently covers DORA.", projectType2: "TOOLKIT · INTERNAL AUDIT", projectType3: "FIELD NOTES · GOVERNANCE", project1: "Notify-Time | Know what’s due. Know when.", project2: "Audit Readiness Toolkit", project3: "Risk & Governance Notes", projectDesc1: "Incident notification deadline calculator for GDPR, NIS2, DORA and the AI Act.", projectDesc2: "Simple templates to make preparation more focused and useful.", projectDesc3: "Short reflections on making risk conversations more useful.",
    contactEyebrow: "HAVE A QUESTION OR IDEA?", contactTitle: "Let’s make it<br /><em>meaningful.</em>", contactText: "Contact me:", experienceTitle: "Professional Experience", experienceEnvest: "Insurance · Compliance", experienceAllianz: "Insurance · Claims", experienceMcb: "Hospitality · Night Auditor", experiencePriv: "Real Estate · Agent/Sales", emailMe: "Email me", cvLink: "CV (Spanish PDF)"
  },
  es: {
    brand: "Arthur A. West", navAbout: "Sobre mí", navWork: "Proyectos", navContact: "Contacto",
    eyebrow: "CUMPLIMIENTO · AUDITORÍA · GOBIERNO", heroTitle: "Arthur A. West",
    heroText: "Soy profesional de compliance con experiencia en seguros, obligaciones regulatorias australianas, protección de datos (CIPP/E) y controles internos.", viewWork: "Ver mis proyectos", getInTouch: "Hablemos", location: "En Madrid", photoHint: "Añade tu foto como <b>photo.jpg</b>",
    aboutLabel: "SOBRE MÍ", credentialsTitle: "Certificación", referenceTitle: "Referencia", referenceRole: "Responsable anterior", referenceLink: "Leer la carta completa (PDF en inglés)", aboutLead: "El buen gobierno ayuda a las personas a dar lo mejor de sí. Aporto estructura, claridad y una perspectiva humana al cumplimiento y la auditoría.",
    workEyebrow: "IDEAS EN ACCIÓN", workTitle: "Proyectos", workIntro: "Algunos proyectos, herramientas e ideas que estoy creando y compartiendo.", projectType1: "HERRAMIENTA · CUMPLIMIENTO", projectTypeAssistant: "ASISTENTE · CUMPLIMIENTO", projectAssistant: "Compliance Assistant | Pregunta a la norma.", projectDescAssistant: "Respuestas con IA basadas en el texto oficial de la UE. Por ahora cubre DORA.", projectType2: "RECURSOS · AUDITORÍA INTERNA", projectType3: "NOTAS · GOBIERNO", project1: "Notify-Time | Know what’s due. Know when.", project2: "Kit de preparación para auditorías", project3: "Notas sobre riesgos y gobierno", projectDesc1: "Calculadora de plazos de notificación para GDPR, NIS2, DORA y la Ley de IA.", projectDesc2: "Plantillas sencillas para preparar auditorías con foco y utilidad.", projectDesc3: "Ideas breves para mejorar las conversaciones sobre riesgos.",
    contactEyebrow: "¿TIENES UNA PREGUNTA O IDEA?", contactTitle: "Hagamos algo<br /><em>que importe.</em>", contactText: "Contáctame:", experienceTitle: "Experiencia profesional", experienceEnvest: "Seguros · Cumplimiento", experienceAllianz: "Seguros · Siniestros", experienceMcb: "Hostelería · Auditor nocturno", experiencePriv: "Inmobiliaria · Agente/Ventas", emailMe: "Escríbeme", cvLink: "CV (PDF en español)"
  },
  pt: {
    brand: "Arthur A. West", navAbout: "Sobre mim", navWork: "Projetos", navContact: "Contacto",
    eyebrow: "CONFORMIDADE · AUDITORIA · GOVERNANÇA", heroTitle: "Arthur A. West",
    heroText: "Sou profissional de compliance com experiência em seguros, obrigações regulamentares australianas, proteção de dados (CIPP/E) e controlos internos.", viewWork: "Conheça o meu trabalho", getInTouch: "Entre em contacto", location: "Em Madrid", photoHint: "Adicione a sua foto como <b>photo.jpg</b>",
    aboutLabel: "SOBRE MIM", credentialsTitle: "Certificação", referenceTitle: "Referência", referenceRole: "Antiga chefia", referenceLink: "Ler a carta completa (PDF em inglês)", aboutLead: "Uma boa governança deve ajudar as pessoas a fazer o seu melhor. Trago estrutura, clareza e uma perspetiva humana à conformidade e à auditoria.",
    workEyebrow: "IDEIAS EM AÇÃO", workTitle: "Projetos", workIntro: "Alguns projetos, ferramentas e perspetivas que estou a criar e a partilhar.", projectType1: "FERRAMENTA · CONFORMIDADE", projectTypeAssistant: "ASSISTENTE · CONFORMIDADE", projectAssistant: "Compliance Assistant | Pergunte à norma.", projectDescAssistant: "Respostas com IA baseadas no texto oficial da UE. Por agora, abrange o DORA.", projectType2: "KIT · AUDITORIA INTERNA", projectType3: "NOTAS · GOVERNANÇA", project1: "Notify-Time | Know what’s due. Know when.", project2: "Kit de preparação para auditorias", project3: "Notas sobre risco e governança", projectDesc1: "Calculadora de prazos de notificação para GDPR, NIS2, DORA e o Regulamento da IA.", projectDesc2: "Modelos simples para uma preparação mais focada e útil.", projectDesc3: "Reflexões breves para melhorar as conversas sobre risco.",
    contactEyebrow: "TEM UMA PERGUNTA OU IDEIA?", contactTitle: "Vamos criar algo<br /><em>com significado.</em>", contactText: "Contacte-me:", experienceTitle: "Experiência profissional", experienceEnvest: "Seguros · Compliance", experienceAllianz: "Seguros · Sinistros", experienceMcb: "Hotelaria · Auditor noturno", experiencePriv: "Imobiliária · Agente/Vendas", emailMe: "Envie-me um email", cvLink: "CV (PDF em espanhol)"
  }
};

function setLanguage(language) {
  const copy = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[key]) element.innerHTML = copy[key];
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
  try { localStorage.setItem("portfolio-language", language); } catch (_) {}
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
document.getElementById("year").textContent = new Date().getFullYear();
let savedLanguage = "en";
try { savedLanguage = localStorage.getItem("portfolio-language") || "en"; } catch (_) {}
setLanguage(savedLanguage);
