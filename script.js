// The English text here must match the text in index.html.
const translations = {
  en: {
    navWork: "Projects", navExperience: "Experience", navContact: "Contact",
    heroRole: "Risk and operations professional who builds practical digital tools.",
    heroText: "Four years in insurance in Australia, at Allianz and Envest. Now in Madrid, doing a Master in Management with a focus on Finance. I work in English, Portuguese and Spanish.",
    viewWork: "See my projects", cvLink: "CV (Spanish PDF)",
    workTitle: "Projects", workIntro: "I designed and built both tools, and this website, using AI.",
    notifyLead: "Shows which incident reports are due, to whom, and by when.",
    notifyText: "After a data breach or cyber incident, several EU laws can start the clock at once, each with its own deadline and authority. Enter the date and sector to get every report in order, on a calendar.",
    notifyMeta: "Covers GDPR, NIS2, DORA and the AI Act. In English and Spanish.", notifyLink: "Try Notify-Time",
    assistantLead: "Ask a question about EU regulation and get the exact Article.",
    assistantText: "These laws are long, and finding the right rule takes time. Ask in plain language, and the AI answers with the Article it relied on and a link to the official text, so you can check it yourself.",
    assistantMeta: "Covers GDPR, NIS2, DORA and the AI Act. In English and Spanish. The first load can take a moment.", assistantLink: "Try Compliance Assistant",
    experienceTitle: "Experience", experienceEnvest: "Insurance · Compliance", experienceAllianz: "Insurance · Claims", experienceMcb: "Hospitality · Night Auditor", experiencePriv: "Real Estate · Agent/Sales",
    credentialsTitle: "Certification", referenceTitle: "Reference", referenceRole: "Former manager", referenceLink: "Read the full letter (PDF)",
    contactTitle: "Contact me"
  },
  es: {
    navWork: "Proyectos", navExperience: "Experiencia", navContact: "Contacto",
    heroRole: "Profesional de riesgos y operaciones que crea herramientas digitales prácticas.",
    heroText: "Cuatro años en el sector asegurador en Australia, en Allianz y Envest. Ahora en Madrid, cursando un Master in Management con especialización en Finanzas. Trabajo en inglés, portugués y español.",
    viewWork: "Ver mis proyectos", cvLink: "CV (PDF)",
    workTitle: "Proyectos", workIntro: "He diseñado y creado las dos herramientas, y esta web, usando IA.",
    notifyLead: "Muestra qué notificaciones hay que enviar, a quién y antes de cuándo.",
    notifyText: "Tras una brecha de datos o un ciberincidente, varias normas de la UE pueden activar plazos a la vez, cada una con su fecha límite y su autoridad. Introduce la fecha y el sector y verás todas las notificaciones en orden, en un calendario.",
    notifyMeta: "Incluye RGPD, NIS2, DORA y el Reglamento de IA. En español e inglés.", notifyLink: "Probar Notify-Time",
    assistantLead: "Pregunta sobre la normativa de la UE y obtén el artículo exacto.",
    assistantText: "Estas normas son largas y encontrar la regla correcta lleva tiempo. Pregunta con tus palabras y la IA responde citando el artículo en que se basa, con un enlace al texto oficial para que puedas comprobarlo.",
    assistantMeta: "Incluye RGPD, NIS2, DORA y el Reglamento de IA. En español e inglés. La primera carga puede tardar un momento.", assistantLink: "Probar Compliance Assistant",
    experienceTitle: "Experiencia", experienceEnvest: "Seguros · Compliance", experienceAllianz: "Seguros · Siniestros", experienceMcb: "Hostelería · Auditor nocturno", experiencePriv: "Inmobiliaria · Agente/Ventas",
    credentialsTitle: "Certificación", referenceTitle: "Referencia", referenceRole: "Responsable anterior", referenceLink: "Leer la carta completa (PDF en inglés)",
    contactTitle: "Contacto"
  },
  pt: {
    navWork: "Projetos", navExperience: "Experiência", navContact: "Contacto",
    heroRole: "Profissional de risco e operações que cria ferramentas digitais práticas.",
    heroText: "Quatro anos no setor segurador na Austrália, na Allianz e na Envest. Agora em Madrid, a fazer um Master in Management com especialização em Finanças. Trabalho em inglês, português e espanhol.",
    viewWork: "Ver os meus projetos", cvLink: "CV (PDF em espanhol)",
    workTitle: "Projetos", workIntro: "Concebi e criei as duas ferramentas, e este site, com recurso a IA.",
    notifyLead: "Mostra que notificações enviar, a quem e até quando.",
    notifyText: "Depois de uma violação de dados ou de um ciberincidente, várias leis da UE podem iniciar prazos ao mesmo tempo, cada uma com a sua data-limite e a sua autoridade. Indique a data e o setor para ver todas as notificações por ordem, num calendário.",
    notifyMeta: "Abrange o RGPD, a NIS2, o DORA e o Regulamento da IA. Em inglês e espanhol.", notifyLink: "Experimentar o Notify-Time",
    assistantLead: "Faça uma pergunta sobre a legislação da UE e obtenha o artigo exato.",
    assistantText: "Estas leis são longas e encontrar a regra certa leva tempo. Pergunte por palavras suas e a IA responde com o artigo em que se baseou e uma ligação para o texto oficial, para que possa confirmar.",
    assistantMeta: "Abrange o RGPD, a NIS2, o DORA e o Regulamento da IA. Em inglês e espanhol. O primeiro carregamento pode demorar um pouco.", assistantLink: "Experimentar o Compliance Assistant",
    experienceTitle: "Experiência", experienceEnvest: "Seguros · Compliance", experienceAllianz: "Seguros · Sinistros", experienceMcb: "Hotelaria · Auditor noturno", experiencePriv: "Imobiliária · Agente/Vendas",
    credentialsTitle: "Certificação", referenceTitle: "Referência", referenceRole: "Antiga chefia", referenceLink: "Ler a carta completa (PDF em inglês)",
    contactTitle: "Contacto"
  }
};

function setLanguage(requested) {
  const language = translations[requested] ? requested : "en";
  const copy = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = copy[element.dataset.i18n];
    if (text) element.textContent = text;
  });
  // The apps exist in English and Spanish, so Portuguese uses the English screenshots.
  document.querySelectorAll("[data-shot]").forEach((image) => {
    const source = `assets/${image.dataset.shot}-${language === "es" ? "es" : "en"}.webp`;
    if (image.getAttribute("src") !== source) image.src = source;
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
