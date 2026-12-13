/* Héctor — Electricista Matriculado & Aire Acondicionado (demo por Cartor Studios) */

export const PHONE_DISPLAY = "+54 11 2475-5300";
export const PHONE_RAW = "541124755300";
export const ADDRESS = "Fray Mamerto Esquiú 1250, Don Torcuato, Buenos Aires";
export const ZONE = "Don Torcuato y Zona Norte GBA";

export const wa = (text) =>
  `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(text)}`;

export const WA_DEFAULT = wa(
  "Hola Héctor, vi tu web. Necesito consultar por un trabajo de electricidad / aire acondicionado."
);

export const WA_QUOTE = (service, zone) =>
  wa(`Hola Héctor, necesito presupuesto de ${service} en ${zone}.`);

export const scrollToSection = (hash) => {
  const el = document.querySelector(hash);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -76 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const IMG = {
  hero: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  svcElec: "https://images.unsplash.com/photo-1758101755915-462eddc23f57?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  svcAire: "https://images.unsplash.com/photo-1726614846573-c1ac2e6161d1?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  svcRepar: "https://images.unsplash.com/photo-1660330589693-99889d60181e?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  svcCert: "https://images.unsplash.com/photo-1553873002-785d775854c9?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
};

export const MARQUEE_ITEMS = [
  "INSTALACIONES ELÉCTRICAS DOMICILIARIAS Y COMERCIALES",
  "AIRE ACONDICIONADO SPLIT — INSTALACIÓN Y MANTENIMIENTO",
  "TABLEROS, TÉRMICAS Y DIFERENCIALES",
  "PUESTA A TIERRA Y MEDICIONES",
  "REPARACIONES Y URGENCIAS",
  "DON TORCUATO · ZONA NORTE GBA",
];

export const SERVICES = [
  {
    id: "electricidad",
    span: "md:col-span-8",
    tag: "SEGURIDAD PRIMERO",
    title: "Instalaciones eléctricas integrales",
    desc: "Cableado nuevo, recambio de instalaciones viejas, bocas y llaves, circuitos dedicados y tablero dividido por secciones con protecciones individuales.",
    bullets: ["Circuitos dedicados por ambiente", "Recambio de cableado antiguo", "Tablero organizado y etiquetado"],
    img: IMG.svcElec,
  },
  {
    id: "climatizacion",
    span: "md:col-span-4",
    tag: "CONFORT TÉRMICO",
    title: "Aire acondicionado split",
    desc: "Instalación de splits con cañería tendida y línea eléctrica dedicada, vacío y carga de gas. Mantenimiento y limpieza por temporada.",
    bullets: ["Split inverter y on/off", "Mantenimiento por temporada", "Línea eléctrica dedicada"],
    img: IMG.svcAire,
  },
  {
    id: "reparaciones",
    span: "md:col-span-4",
    tag: "RESPUESTA RÁPIDA",
    title: "Diagnóstico y reparaciones",
    desc: "Fugas de corriente que disparan el disyuntor, falsos contactos, llaves quemadas y cortes imprevistos en casas y comercios.",
    bullets: ["Detección de fugas a tierra", "Recambio de térmicas y diferenciales", "Corrección de falsos contactos"],
    img: IMG.svcRepar,
  },
  {
    id: "certificaciones",
    span: "md:col-span-8",
    tag: "FIRMA MATRICULADA",
    title: "Matrícula y certificaciones",
    desc: "Como electricista matriculado: mediciones de puesta a tierra, certificados de aptitud eléctrica y documentación para habilitaciones y aseguradoras.",
    bullets: ["Medición de puesta a tierra", "Certificados de aptitud eléctrica", "Documentación para habilitaciones"],
    img: IMG.svcCert,
  },
];

export const PORTFOLIO = [
  {
    title: "Normalización de tablero",
    loc: "Don Torcuato",
    spec: "Tablero · Protecciones · Orden de cableado",
    img: "https://images.unsplash.com/photo-1635335874521-7987db781153?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  },
  {
    title: "Montaje de condensadoras exteriores",
    loc: "Don Torcuato",
    spec: "Split · Unidad exterior · Fijación reforzada",
    img: "https://images.unsplash.com/photo-1718203862467-c33159fdc504?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  },
  {
    title: "Medición y protocolo de trabajo",
    loc: "Zona Norte GBA",
    spec: "Pinza amperométrica · Puesta a tierra",
    img: "https://images.unsplash.com/photo-1553873002-785d775854c9?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  },
  {
    title: "Instalación eléctrica en obra",
    loc: "Don Torcuato",
    spec: "Cableado · Bocas · Circuitos",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  },
  {
    title: "Split montado y terminado",
    loc: "Don Torcuato",
    spec: "Instalación · Prueba de funcionamiento",
    img: "https://images.unsplash.com/photo-1759772238012-9d5ad59ae637?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  },
  {
    title: "Unidad exterior instalada",
    loc: "Zona Norte GBA",
    spec: "Condensadora · Ménsula · Desagüe",
    img: "https://images.unsplash.com/photo-1681042803902-f79c240d8f03?crop=entropy&cs=srgb&fm=jpg&q=85&auto=format",
  },
];

export const QUOTE_SERVICES = [
  "Instalación eléctrica",
  "Aire acondicionado — instalación",
  "Aire acondicionado — mantenimiento",
  "Reparación urgente",
  "Certificado de aptitud eléctrica",
];

export const EMAIL_DRAFT = {
  subject: "Web demo para tu negocio — Héctor Electricista Matriculado & Aire Acondicionado",
  body: `Hola Héctor:

Te escribe el equipo de Cartor Studios. Buscando electricistas matriculados en Don Torcuato encontramos tus datos y tus buenas valoraciones. Lo que no encontramos fue lo demás: una página web propia donde te encuentren, ni un portfolio online con tus trabajos.

Para resolverlo te armamos una demo en vivo, hecha a tu medida: tus servicios de instalaciones eléctricas y aire acondicionado, tu zona (Don Torcuato), tu teléfono (+54 11 2475-5300) y cada botón de contacto directo a tu WhatsApp.

Podés verla acá: [link de la demo]

¿Qué te beneficia?
- Que te encuentren en Google cuando buscan un electricista o instalador de aire en la zona.
- Un portfolio online con fotos de tus trabajos reales.
- Consultas que te llegan armadas, directo a tu WhatsApp.
- Una imagen profesional a la altura de tu matrícula.

Si te gusta, la ajustamos con tus fotos y tus servicios, y la dejamos online con tu propio dominio (por ejemplo, hectorelectricista.com.ar). ¿Charlamos 10 minutos esta semana?

Un saludo,
Cartor Studios`,
};

export const WA_PITCH = wa(
  "Hola Héctor, soy de Cartor Studios. Vi tus buenas valoraciones y te armamos una web demo a tu medida para tu negocio de electricidad y aire acondicionado en Don Torcuato. ¿Te la muestro? ¿Cuándo te queda cómodo charlar?"
);
