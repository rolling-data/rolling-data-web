const translations = {
  es: {
    navServices:'Servicios',navSolutions:'Soluciones',navPortfolio:'Portfolio',navAbout:'Nosotros',navContact:'Contacto',
    eyebrow:'INGENIERÍA DE DATOS Y SOLUCIONES CLOUD',heroTitle:'Tus datos merecen <em>una mejor ingeniería.</em>',
    heroDescription:'Desarrollamos pipelines dentro de plataformas de datos existentes y diseñamos e implementamos arquitecturas Lakehouse, desde los sistemas de origen hasta datos confiables y listos para el negocio.',
    exploreServices:'Explorar servicios <span aria-hidden="true">↗</span>',seeWork:'Ver nuestro trabajo →',years:'años de experiencia en IT',focusAreas:'soluciones principales',bilingual:'consultoría bilingüe',
    whatWeDo:'QUÉ HACEMOS',servicesTitle:'Dos formas de hacer avanzar tus datos.',servicesIntro:'Proyectos con alcance claro: desarrollamos procesos de datos en tu entorno actual o implementamos una nueva plataforma Lakehouse.',
    service1:'Integración de datos y pipelines',service1Desc:'Desarrollamos y automatizamos pipelines ETL/ELT dentro de tu entorno de datos existente, desde bases de datos, archivos, APIs o almacenamiento cloud hasta el destino acordado.',
    service2:'Implementación Lakehouse',service2Desc:'Diseñamos e implementamos arquitecturas Lakehouse sobre infraestructura cloud provista por el cliente, incluyendo ingesta, transformaciones y las capas acordadas, como Bronze, Silver y Gold.',
    service3:'Procesamiento y automatización de datos',service3Desc:'Transformamos, validamos y automatizamos procesos recurrentes con Python, SQL y herramientas de datos en la nube.',
    service4:'Arquitectura y diseño de datos',service4Desc:'Diseñamos soluciones nuevas: definimos orígenes, destinos, flujos de datos, arquitectura y tecnologías adecuadas.',
    howWeHelp:'CÓMO AYUDAMOS',solutionsTitle:'¿Qué entrega cada proyecto?',solutionsIntro:'La diferencia está en el alcance: un proceso de datos funcionando en una plataforma existente o una arquitectura Lakehouse implementada. Cada proyecto se define y estima individualmente.',
    solution1:'Pipelines en una plataforma existente',solution2:'Nueva arquitectura Lakehouse',
    package1:'Desarrollamos uno o más pipelines acordados, con extracción, transformación, carga, validación y documentación. El destino puede ser una base de datos, un Data Lake o una capa Bronze/Silver/Gold existente.',package2:'Diseñamos e implementamos la base Lakehouse acordada y sus flujos de datos, incluyendo almacenamiento, procesamiento y las capas Bronze, Silver y Gold que requiera el proyecto.',
    selectedWork:'TRABAJOS SELECCIONADOS',portfolioTitle:'Ingeniería puesta en práctica.',portfolioIntro:'Demostración técnica de un lakehouse de datos de seguros, con datos sintéticos y arquitectura medallion.',viewProject:'Ver proyecto demostrativo en GitHub ↗',demoNote:'Proyecto demostrativo independiente; no es un caso de un cliente.',bronze:'Ingesta de datos crudos',silver:'Limpieza y transformación',gold:'Analítica lista para negocio',
    whoWeAre:'QUIÉNES SOMOS',aboutTitle:'Experiencia profunda. Ejecución enfocada.',aboutP1:'Rolling Data es una consultora independiente de ingeniería de datos, basada en más de 25 años de experiencia en IT corporativa, desarrollo de software y plataformas modernas de datos en la nube.',aboutP2:'Nuestro enfoque es práctico: entender el flujo de datos, definir un alcance manejable, construir soluciones confiables y documentar lo necesario para operarlas y ampliarlas.',
    getInTouch:'CONTACTO',contactTitle:'Hagamos avanzar tus datos.',contactDesc:'Contanos sobre tu proyecto de ingeniería de datos. Trabajamos principalmente en entornos provistos por el cliente y evaluamos por separado la configuración de infraestructura cuando sea necesaria.',emailUs:'Escribinos por correo ↗',footer:'Consultoría independiente en ingeniería de datos'
  }
};
const english = {};
document.querySelectorAll('[data-i18n]').forEach(el => { english[el.dataset.i18n] = el.innerHTML; });
function setLanguage(lang) {
  const dict = lang === 'es' ? translations.es : english;
  document.querySelectorAll('[data-i18n]').forEach(el => { const value = dict[el.dataset.i18n]; if (value !== undefined) el.innerHTML = value; });
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => { const active = btn.dataset.lang === lang; btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active)); });
  try { localStorage.setItem('rolling-data-lang',lang); } catch (_) {}
}
document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click',()=>setLanguage(btn.dataset.lang)));
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click',()=>{ const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu'); });
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent = new Date().getFullYear();
try { const saved = localStorage.getItem('rolling-data-lang'); if(saved==='es') setLanguage('es'); } catch (_) {}
