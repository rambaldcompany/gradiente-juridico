import { sectorsEn } from "@/lib/content-en";
import type { Locale } from "@/lib/locale";
import { media } from "@/lib/media";

export interface Sector {
  slug: string;
  title: string;
  description: string;
  body: string;
  framework: string;
  context: string[];
  when: string[];
  process: string[];
  typicalIssues: string[];
  audience: string;
  includes: string[];
  serviceSlugs: string[];
  image: string;
}

export const sectors: Sector[] = [
  {
    slug: "propiedad-intelectual",
    title: "Propiedad intelectual",
    description:
      "El mapa completo del activo: qué va a la SIC, qué a la DNDA y qué se queda en secreto.",
    body: "Si el negocio depende de un signo, una invención, una forma o un contenido, la PI no es un trámite aparte: es el perímetro de lo que puedes defender, licenciar o vender.",
    framework:
      "En Colombia la propiedad industrial (marcas, patentes, diseños, secretos) se tramita ante la SIC, con la Decisión 486 como régimen andino. El derecho de autor y el software se rigen por la Ley 23 de 1982, la Decisión 351 y la DNDA. Mezclar las vías es el error más caro.",
    context: [
      "Un portafolio coherente evita duplicar gastos y huecos: la marca del producto, el diseño del empaque, el código de la app y el know-how de producción no se protegen con el mismo instrumento.",
      "Ordenamos titularidad, prioridad de registro y contratos para que el activo aguante crecimiento, un socio o una controversia — sin inventar una red de oficinas ni un trámite que el caso no necesita.",
    ],
    when: [
      "Hay varios activos sueltos (nombre, logo, producto, contenido) sin mapa",
      "Vas a licenciar, franquiciar o vender la compañía",
      "Un tercero se acerca al signo, a la forma o al código",
      "El equipo no sabe qué es registrable y qué debe permanecer interno",
    ],
    process: [
      "Inventario de intangibles y de quién figura como titular",
      "Prioridad: registrar, reservar como secreto o solo contractualizar",
      "Expedientes ante SIC o DNDA y alineación de contratos",
      "Vigilancia y protocolo de reacción ante copias o oposiciones",
    ],
    typicalIssues: [
      "Marca usada años sin solicitud, y un tercero acaba de publicarla en Gaceta",
      "Software sin cesión y marca a nombre de la persona natural del fundador",
      "Diseño divulgado en Instagram antes de pedirlo",
      "Contratos de distribución que dejan el uso de marca sin control",
    ],
    audience:
      "Empresas y titulares que necesitan un portafolio de PI coherente, no piezas sueltas.",
    includes: [
      "Diagnóstico del portafolio de PI",
      "Prioridad de qué registrar y qué guardar como secreto",
      "Trámites ante SIC y DNDA según el activo",
      "Contratos alineados con la titularidad",
    ],
    serviceSlugs: [
      "registro-de-marcas",
      "patentes-de-invencion",
      "disenos-industriales",
      "derechos-de-autor",
      "contratos-y-negocios",
    ],
    image: media.copyright,
  },
  {
    slug: "asuntos-corporativos",
    title: "Asuntos corporativos",
    description:
      "Sociedad, gobierno y contratos que sostienen la operación, no solo el trámite de constitución.",
    body: "El asunto corporativo aparece cuando hay que constituir, pactar entre socios, contratar con terceros o dejar facultades claras para operar.",
    framework:
      "La sociedad, una vez constituida, es una persona distinta de sus socios. Los administradores quedan sujetos a buena fe, diligencia y lealtad. Los contratos comerciales definen cómo se entra, cómo se opera y cómo se sale.",
    context: [
      "Ordenamos estatutos, facultades, pactos entre socios y los contratos que mueven el negocio, para que el activo y las decisiones queden en la sociedad correcta.",
      "La separación patrimonial no es un escudo absoluto: se usa para emprender, no para dejar deudas en una compañía y beneficios en otra.",
    ],
    when: [
      "Vas a constituir, transformar o entrar un socio",
      "Hay que pactar gobierno, mayorías o salida",
      "Un contrato de suministro, distribución o prestación no cubre el negocio real",
      "Un administrador decide con conflicto de interés",
    ],
    process: [
      "Lectura de la estructura actual y de quién decide",
      "Estatutos, pactos y poderes alineados con la operación",
      "Contratos con terceros y reglas de confidencialidad",
      "Protocolo si aparece un conflicto entre socios o con la administración",
    ],
    typicalIssues: [
      "La sociedad existe, pero el negocio sigue a nombre personal",
      "No hay pacto de socios y el desacuerdo paraliza la operación",
      "Facultades del representante no alcanzan para el contrato que se va a firmar",
      "Un negocio con un vinculado no pasó por el máximo órgano",
    ],
    audience:
      "Empresas, familias empresarias y fundadores que necesitan orden societario y contractual.",
    includes: [
      "Constitución y ajustes estatutarios",
      "Pactos de socios y gobierno",
      "Contratos comerciales de la operación",
      "Lectura de deberes de administradores",
    ],
    serviceSlugs: [
      "sociedades-y-gobierno-corporativo",
      "contratos-y-negocios",
    ],
    image: media.corporate,
  },
  {
    slug: "emprendimiento",
    title: "Emprendimiento y empresa",
    description:
      "Marca, contratos y PI del día uno, sin esperar a que el conflicto llegue.",
    body: "El emprendimiento suele arrancar con un nombre en redes y un producto en el mercado. El hueco aparece en la ronda, en el primer socio o cuando alguien copia el signo.",
    framework:
      "La marca se constituye con el registro en la SIC. Los socios y colaboradores se rigen por contratos y, si hay código u obras, por cesiones de autor. Los secretos de la operación (proveedores, recetas, playbooks) solo existen si hay reserva efectiva, no un PDF titulado “confidencial”.",
    context: [
      "Ordenamos la marca, las reglas entre fundadores y lo que no se puede copiar, para que el siguiente canal o inversionista no encuentre un titular distinto al de la sociedad.",
      "No hace falta un departamento legal: hace falta un orden mínimo —signo, titularidad, NDA con quien ve el producto— antes de gastar en pauta.",
    ],
    when: [
      "El nombre ya está en Instagram y no hay solicitud de marca",
      "Entran un socio, un inversionista o un primer empleado clave",
      "Vas a fabricar o a licenciar el producto",
      "Un competidor usa un signo o un empaque parecido",
    ],
    process: [
      "Chequeo del nombre y de las clases frente a la SIC",
      "Titularidad en la sociedad, no en la persona natural por accidente",
      "Acuerdos entre socios y con quienes diseñan o programan",
      "Plan corto: qué registrar ahora y qué puede esperar",
    ],
    typicalIssues: [
      "La marca está a nombre de un fundador que ya no está",
      "El logo lo hizo un amigo sin factura ni cesión",
      "Se lanza en tres ciudades sin vigilancia del signo",
      "El pitch deck describe el “secreto” en detalle",
    ],
    audience:
      "Fundadores y marcas en crecimiento que necesitan proteger identidad y relaciones comerciales desde ahora.",
    includes: [
      "Registro y estrategia de marca",
      "Acuerdos entre socios y colaboradores",
      "Cesiones de diseño, contenido o código",
      "Preparación para inversión o expansión",
    ],
    serviceSlugs: [
      "registro-de-marcas",
      "derechos-de-autor",
      "sociedades-y-gobierno-corporativo",
      "contratos-y-negocios",
    ],
    image: media.opportunity,
  },
  {
    slug: "resolucion-de-controversias",
    title: "Resolución de controversias",
    description:
      "Cuando el desacuerdo ya está: vía, riesgo y un resultado que el negocio pueda cumplir.",
    body: "No todo conflicto termina en un juicio largo. La vía se elige según el objetivo: cese, cobro, acuerdo o defensa ante una autoridad.",
    framework:
      "En Colombia las controversias de empresa y de propiedad intelectual pueden ir a jueces, a la SIC, a la DNDA o a un acuerdo. El camino depende del plazo, de la prueba y de lo que el cliente necesita que ocurra en el mercado.",
    context: [
      "Ordenamos el expediente, el riesgo de seguir o de conciliar, y la estrategia con el resto del equipo cuando el asunto mezcla marca, contrato y sociedad.",
      "El detalle de cada cliente se trata con reserva. Aquí se describe el método, no un caso identificable.",
    ],
    when: [
      "Llegó un requerimiento, una oposición o una demanda",
      "Un socio, un proveedor o un licenciatario incumple",
      "Hay que cobrar o defender un crédito con base contractual",
      "La marca o el contenido de un tercero está demasiado cerca",
    ],
    process: [
      "Lectura del objetivo comercial y de los plazos",
      "Elección de vía: acuerdo, autoridad o juez",
      "Estrategia de prueba y de comunicación",
      "Seguimiento hasta un resultado ejecutable",
    ],
    typicalIssues: [
      "Se responde tarde un requerimiento porque nadie tenía el expediente",
      "El contrato no prevé cómo se sale del conflicto",
      "Se litiga la marca sin revisar primero la titularidad",
      "Un acuerdo verbal no se puede cumplir",
    ],
    audience:
      "Empresas y titulares que necesitan defender un activo o una relación comercial con criterio de negocio.",
    includes: [
      "Estrategia de controversia en PI y en contratos",
      "Actuaciones ante SIC, DNDA y jueces",
      "Negociación y acuerdos ejecutables",
      "Coordinación con el equipo de la firma",
    ],
    serviceSlugs: ["litigios-y-solucion-de-controversias", "contratos-y-negocios"],
    image: media.strategy,
  },
];

export function listSectors(locale: Locale = "es"): Sector[] {
  if (locale !== "en") return sectors;
  return sectors.map((sector) => ({
    ...sector,
    ...sectorsEn[sector.slug],
  }));
}

export function getSector(slug: string, locale: Locale = "es") {
  return listSectors(locale).find((sector) => sector.slug === slug);
}
