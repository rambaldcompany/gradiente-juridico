import type { InsightRecord } from "@/lib/insights-data";

const bi = (es: string, en: string) => ({ es, en });

export const newsletterRecords: InsightRecord[] = [
  {
    slug: "datos-personales-plataformas-gratuitas",
    publishedAt: "2026-12-02",
    image: "/images/ai.webp",
    kicker: bi("Datos", "Data"),
    title: bi(
      "Datos personales: la onerosidad de las plataformas digitales “gratuitas”",
      "Personal data: when a “free” digital platform is not free"
    ),
    summary: bi(
      "Una opinión del TJUE reabre la pregunta de si entregar datos y autorizar su uso comercial puede ser una forma de pago. El Código Civil colombiano no exige que el precio sea en dinero.",
      "An opinion before the CJEU reopens whether handing over data and authorizing commercial use can be a form of payment. Colombia’s Civil Code does not require the price to be money."
    ),
    dateLabel: bi("Helena Novoa · 2026", "Helena Novoa · 2026"),
    sections: [
      {
        title: bi("El caso europeo", "The European case"),
        paragraphs: [
          bi(
            "En febrero de 2015, la página alemana de registro de Facebook incluía la afirmación: “Facebook es gratis y lo será siempre”. La Federación Alemana de Organizaciones de Consumidores cuestionó ese mensaje al considerar que el usuario realmente entregaba algo a cambio: sus datos personales y la autorización para su uso con fines comerciales.",
            "In February 2015, Facebook’s German sign-up page stated: “Facebook is free and always will be.” The German Federation of Consumer Organisations challenged that message on the view that the user was giving something in return: personal data and authorization to use it for commercial purposes."
          ),
          bi(
            "La controversia llegó ante el Tribunal de Justicia de la Unión Europea mediante el asunto C-643/25. El 19 de noviembre, Laila Medina, abogada general del TJUE, presentó una opinión independiente en la que propuso considerar que la entrega de datos personales y el consentimiento para su uso comercial pueden constituir una forma de pago, aunque el usuario no desembolse dinero. Medina no representa a la asociación alemana ni su opinión constituye todavía una sentencia.",
            "The dispute reached the Court of Justice of the European Union as case C-643/25. On 19 November, Advocate General Laila Medina proposed that handing over personal data and consenting to commercial use can amount to a form of payment even if the user pays no money. She does not represent the German association, and the opinion is not yet a judgment."
          ),
        ],
      },
      {
        title: bi("Lectura desde Colombia", "A reading from Colombia"),
        paragraphs: [
          bi(
            "El artículo 1497 del Código Civil no condiciona la onerosidad de un contrato al pago de un precio en dinero: el contrato es oneroso cuando tiene por objeto la utilidad de ambos contratantes, gravándose cada uno a beneficio del otro. Un contrato puede ser oneroso sin precio monetario, si ambos obtienen una utilidad y asumen un gravamen.",
            "Article 1497 of the Civil Code does not tie an onerous contract to a price in money: a contract is onerous when it aims at the utility of both parties, each assuming a burden for the other’s benefit. A contract can be onerous without a cash price if both obtain a utility and assume a burden."
          ),
          bi(
            "En las plataformas, el intercambio podría plantearse así: datos y autorización para su tratamiento comercial a cambio de acceso, interacción, comunicación y entretenimiento. Eso no significa que el usuario “venda” sus datos ni que deje de ser su titular. La autorización no equivale a una transferencia definitiva de propiedad, pero puede representar un gravamen relevante y una ventaja económica para el proveedor.",
            "On platforms the exchange can be framed as data and authorization for commercial processing in return for access, interaction, communication and entertainment. That does not mean the user “sells” the data or ceases to be the data subject. Authorization is not a definitive transfer of ownership, but it can be a legally relevant burden and an economic advantage for the provider."
          ),
        ],
      },
      {
        title: bi("¿Sigue siendo “gratuito”?", "Can it still be called “free”?"),
        paragraphs: [
          bi(
            "La Ley 1480 de 2011 considera engañosa la publicidad cuyo mensaje no corresponda a la realidad o resulte insuficiente de manera que pueda inducir a error. Las condiciones objetivas anunciadas obligan al anunciante. La legislación colombiana todavía no responde expresamente si es engañoso afirmar que una plataforma es gratuita cuando el acceso está condicionado a la entrega y explotación comercial de datos personales.",
            "Law 1480 of 2011 treats as misleading advertising whose message does not match reality or is so incomplete that it can induce error. Announced objective conditions bind the advertiser. Colombian law does not yet say expressly whether it is misleading to call a platform free when access is conditioned on handing over personal data for commercial exploitation."
          ),
          bi(
            "La ausencia de un pago en dinero respalda el uso cotidiano de “gratuito”. Pero el artículo 1497 permite preguntarse si la gratuidad debe mirarse solo desde el precio o también desde utilidades y gravámenes recíprocos. La decisión del TJUE sigue pendiente y en Colombia no hay, hasta ahora, un pronunciamiento que resuelva esta discusión.",
            "The absence of a cash payment supports everyday use of “free.” Article 1497 still allows asking whether gratuity should be read only from price or also from reciprocal utilities and burdens. The CJEU decision is still pending, and Colombia has no ruling that settles this discussion."
          ),
        ],
      },
    ],
    takeaways: [
      bi(
        "Oneroso no exige precio en dinero: basta utilidad y gravamen recíprocos.",
        "Onerous does not require a cash price: reciprocal utility and burden can suffice."
      ),
      bi(
        "Autorizar el tratamiento no es vender los datos ni perder la titularidad.",
        "Authorizing processing is not selling the data or losing data-subject status."
      ),
      bi(
        "La pregunta abierta es si “gratis” informa el intercambio económico real.",
        "The open question is whether “free” discloses the real economic exchange."
      ),
    ],
  },
  {
    slug: "cesion-software-produccion-futura",
    publishedAt: "2026-11-18",
    image: "/images/tech-circuit.webp",
    kicker: bi("Autor", "Copyright"),
    title: bi(
      "Un don’t al ceder software: no abarcar toda la producción futura",
      "A don’t when assigning software: do not sweep in all future works"
    ),
    summary: bi(
      "Se puede encargar un desarrollo futuro. Lo que el artículo 183 de la Ley 23 de 1982 vuelve ineficaz es ceder, de modo general, cualquier programa que el autor cree después.",
      "A future development can be commissioned. What article 183 of Law 23 of 1982 makes ineffective is a general assignment of any program the author may later create."
    ),
    dateLabel: bi("Helena Novoa · 2026", "Helena Novoa · 2026"),
    sections: [
      {
        title: bi("La cláusula de más", "The extra clause"),
        paragraphs: [
          bi(
            "Una empresa contrata a una persona para desarrollar una plataforma. El contrato identifica el software, describe el proyecto, sus funcionalidades y las entregas. Luego añade: “el desarrollador cede todos los derechos sobre cualquier programa que cree en el futuro”. Parece una protección adicional. Plantea un problema.",
            "A company hires someone to build a platform. The contract identifies the software, the project, the features and the deliveries. It then adds: “the developer assigns all rights in any program created in the future.” It looks like extra protection. It creates a problem."
          ),
          bi(
            "El artículo 183 de la Ley 23 de 1982 establece que es ineficaz la estipulación por la cual el autor transfiera, de modo general o indeterminable, su producción futura. La cláusula del ejemplo pretende abarcar cualquier programa posterior, sin permitir determinar cuáles obras quedarían comprendidas.",
            "Article 183 of Law 23 of 1982 makes ineffective a stipulation by which the author transfers, in a general or unascertainable way, future production. The sample clause tries to cover any later program without making it possible to tell which works are included."
          ),
        ],
      },
      {
        title: bi("Lo que sí presume la ley", "What the statute does presume"),
        paragraphs: [
          bi(
            "En contratos laborales y de prestación de servicios, cuando el contrato consta por escrito, la ley presume —salvo pacto distinto— que los derechos patrimoniales sobre las obras creadas en cumplimiento de ese contrato se transfieren al empleador o a quien encargó el trabajo, en la medida necesaria para sus actividades habituales.",
            "In employment and services contracts in writing, the statute presumes — unless the parties agree otherwise — that economic rights in works created in performance of that contract transfer to the employer or the commissioning party, to the extent needed for their ordinary activities."
          ),
          bi(
            "Esa presunción puede comprender desarrollos posteriores a la firma, justamente los creados para cumplir el contrato. Por eso el alcance del trabajo debe permitir establecer cuáles son: proyecto, período, temas, funcionalidades o entregables. Contratar un desarrollo futuro es posible. Lo costoso es pretender abarcar, sin forma de determinarlas, todas las obras que el autor pueda crear más adelante.",
            "That presumption can cover developments after signing, precisely those made to perform the contract. The scope of the work should make it possible to tell which they are: project, term, topics, features or deliverables. Commissioning a future development is possible. What creates later conflict is sweeping in, with no way to identify them, every work the author might later create."
          ),
        ],
      },
    ],
    takeaways: [
      bi(
        "La cesión general de la producción futura es ineficaz.",
        "A general assignment of future production is ineffective."
      ),
      bi(
        "La presunción legal cubre lo creado para cumplir el contrato escrito.",
        "The statutory presumption covers what is created to perform the written contract."
      ),
      bi(
        "Si luego se cede a un tercero, hay que poder decir qué se recibió.",
        "If rights are later assigned onward, you must be able to say what was received."
      ),
    ],
  },
  {
    slug: "nda-lo-que-realmente-importa",
    publishedAt: "2026-11-04",
    image: "/images/strategy.webp",
    kicker: bi("Secretos", "Secrets"),
    title: bi(
      "Sobre los NDA: proteger lo que realmente importa",
      "On NDAs: protect what actually matters"
    ),
    summary: bi(
      "Un acuerdo de confidencialidad no es un formato previo a la reunión. Sirve cuando identifica qué información tiene valor, quién puede verla y para qué.",
      "A confidentiality agreement is not a form you sign before the meeting. It works when it identifies which information has value, who may see it and for what."
    ),
    dateLabel: bi("Helena Novoa · 2026", "Helena Novoa · 2026"),
    sections: [
      {
        title: bi("No todo está en un certificado", "Not everything is on a certificate"),
        paragraphs: [
          bi(
            "Las conversaciones de propiedad intelectual suelen ir a marcas, patentes, diseños o derechos de autor. Para muchas empresas lo más valioso no está registrado: un secreto empresarial, el modelo de negocio, una base de datos, la forma de estructurar una operación, una lista de clientes, un algoritmo, una metodología o una negociación en curso.",
            "Intellectual-property conversations often go straight to trademarks, patents, designs or copyright. For many companies the most valuable thing is unregistered: a trade secret, the business model, a database, how an operation is structured, a client list, an algorithm, a method or a negotiation in progress."
          ),
        ],
      },
      {
        title: bi("El NDA que no protege", "The NDA that does not protect"),
        paragraphs: [
          bi(
            "Muchos modelos usan definiciones amplias de “información confidencial”, pero no aterrizan el negocio, la información que se va a compartir ni los riesgos de la relación. El documento existe y no necesariamente protege.",
            "Many templates use broad definitions of “confidential information” and never land the business, the information that will actually be shared or the risks of the relationship. The document exists and does not necessarily protect."
          ),
          bi(
            "Un NDA útil debería responder qué se va a revelar, si incluye secretos, bases de datos o información técnica, financiera o comercial, quién tendrá acceso, para qué finalidad, qué usos quedan prohibidos, qué medidas mínimas de seguridad se exigen, qué pasa con la información derivada, por cuánto tiempo rige la obligación, qué ocurre si hay datos personales y qué remedios existen si se incumple.",
            "A useful NDA should answer what will be disclosed, whether it includes secrets, databases or technical, financial or commercial information, who will have access, for what purpose, which uses are forbidden, what minimum security measures are required, what happens to derived information, how long the duty lasts, what happens if personal data is involved and what remedies exist on breach."
          ),
        ],
      },
    ],
    takeaways: [
      bi(
        "El NDA no reemplaza una estrategia de PI; la completa cuando el valor aún no se ha divulgado.",
        "An NDA does not replace an IP strategy; it completes one when the value has not yet been disclosed."
      ),
      bi(
        "Definir “confidencial” en abstracto no dice qué hay que guardar.",
        "Defining “confidential” in the abstract does not say what must be kept."
      ),
      bi(
        "Antes de firmar: ¿este texto protege lo que hace valioso el negocio?",
        "Before signing: does this text protect what makes the business valuable?"
      ),
    ],
  },
  {
    slug: "limites-separacion-patrimonial",
    publishedAt: "2026-10-21",
    image: "/images/corporate.webp",
    kicker: bi("Sociedades", "Companies"),
    title: bi(
      "Límites de la separación patrimonial",
      "Limits of limited liability"
    ),
    summary: bi(
      "La sociedad es una persona distinta de sus socios y responde con su propio patrimonio. Esa separación no es absoluta cuando se abusa de la estructura.",
      "A company is a person distinct from its partners and answers with its own estate. That separation is not absolute when the structure is abused."
    ),
    dateLabel: bi("Helena Novoa · 2026", "Helena Novoa · 2026"),
    sections: [
      {
        title: bi("Para qué sirve", "What it is for"),
        paragraphs: [
          bi(
            "Una de las principales ventajas de constituir una sociedad es la separación patrimonial. Constituida legalmente, la sociedad es una persona jurídica distinta de sus socios. Tiene sus propios bienes, celebra contratos, contrae obligaciones y, como regla, responde por sus deudas con su propio patrimonio.",
            "One main advantage of forming a company is patrimonial separation. Once legally formed, the company is a legal person distinct from its partners. It has its own assets, enters contracts, incurs obligations and, as a rule, answers for its debts with its own estate."
          ),
          bi(
            "Eso no es una estrategia para eludir responsabilidades. Facilita la inversión y actividades que de otro modo serían demasiado riesgosas. La separación, sin embargo, no es absoluta.",
            "That is not a strategy to dodge responsibility. It makes investment and activities possible that would otherwise be too risky. The separation is not absolute."
          ),
        ],
      },
      {
        title: bi("El caso de 2018", "The 2018 case"),
        paragraphs: [
          bi(
            "La Corte Suprema de Justicia estudió en 2018 una sociedad de producción de carbón en liquidación obligatoria, controlada casi en su totalidad por matrices que adquirían prácticamente toda su producción. Se sostuvo que las controlantes impusieron condiciones desfavorables, comprando por debajo del precio que correspondía y beneficiando sus propias actividades mientras se deterioraba el patrimonio de la subordinada, que acumuló obligaciones laborales y pensionales que no podía atender.",
            "In 2018 the Supreme Court of Justice reviewed a coal-producing company in mandatory liquidation, almost entirely controlled by parent companies that bought nearly all of its output. The parents were said to have imposed unfavorable terms, buying below the proper price and benefiting their own activities while the subsidiary’s estate deteriorated and labor and pension obligations piled up."
          ),
          bi(
            "La Corte concluyó que la insolvencia no podía verse como un hecho independiente de las decisiones de las matrices y les atribuyó responsabilidad subsidiaria respecto de determinadas obligaciones laborales. La separación no puede usarse para concentrar beneficios en unas sociedades y dejar pérdidas y deudas en otra del mismo grupo.",
            "The Court held that insolvency could not be treated as independent of the parents’ decisions and assigned them subsidiary liability for certain labor obligations. Separation cannot be used to concentrate benefits in some companies and leave losses and debts in another of the same group."
          ),
          bi(
            "El caso no implica que toda insolvencia permita perseguir el patrimonio de los socios o de las matrices. La extensión sigue siendo excepcional y exige demostrar una conducta abusiva, el perjuicio y la relación entre ambos.",
            "The case does not mean every insolvency lets creditors reach partners or parents. Extension remains exceptional and requires proof of abusive conduct, harm and the link between them."
          ),
        ],
      },
    ],
    takeaways: [
      bi(
        "La separación patrimonial es la regla, no un escudo absoluto.",
        "Limited liability is the rule, not an absolute shield."
      ),
      bi(
        "El control que concentra beneficios y deja deudas puede romper esa regla.",
        "Control that concentrates benefits and leaves debts can break that rule."
      ),
      bi(
        "Extender la responsabilidad sigue siendo excepcional y hay que probar el abuso.",
        "Extending liability remains exceptional and the abuse must be proved."
      ),
    ],
  },
  {
    slug: "deber-de-lealtad-del-administrador",
    publishedAt: "2026-10-08",
    image: "/images/office.webp",
    kicker: bi("Sociedades", "Companies"),
    title: bi(
      "El deber de lealtad del administrador societario",
      "The corporate manager’s duty of loyalty"
    ),
    summary: bi(
      "Buena fe, diligencia y lealtad orientan al administrador. El conflicto no desaparece porque otra persona firme el negocio.",
      "Good faith, diligence and loyalty govern the manager. A conflict does not disappear because someone else signs the deal."
    ),
    dateLabel: bi("Helena Novoa · 2026", "Helena Novoa · 2026"),
    sections: [
      {
        title: bi("Tres principios", "Three principles"),
        paragraphs: [
          bi(
            "Quien acepta administrar una sociedad no asume solo representación o gestión. El artículo 23 de la Ley 222 de 1995 reúne buena fe, diligencia y lealtad. La buena fe exige conducta recta; la diligencia, el cuidado de un buen hombre de negocios; la lealtad, anteponer el interés de la sociedad al propio o al de terceros.",
            "Whoever agrees to manage a company takes on more than representation. Article 23 of Law 222 of 1995 gathers good faith, diligence and loyalty. Good faith requires upright conduct; diligence, the care of a prudent business person; loyalty, putting the company’s interest ahead of one’s own or a third party’s."
          ),
          bi(
            "El numeral 7 exige abstenerse de participar, por sí o por interpuesta persona, en actividades que compitan con la sociedad o en actos con conflicto de intereses, salvo autorización expresa del máximo órgano social. Hay conflicto cuando el administrador tiene un interés directo o indirecto que puede comprometer su objetividad. No hace falta demostrar que ese interés determinó la conducta: basta un riesgo real de que el criterio se vea afectado.",
            "Item 7 requires abstaining, personally or through another person, from activities that compete with the company or from acts involving a conflict of interest, unless the highest corporate body expressly authorizes them. A conflict exists when the manager has a direct or indirect interest that can compromise objectivity. It is not necessary to prove that the interest determined the conduct: a real risk that judgment is affected is enough."
          ),
        ],
      },
      {
        title: bi("Detrás de otro", "Behind someone else"),
        paragraphs: [
          bi(
            "“Por interpuesta persona” tiene alcance amplio. No basta con no firmar, no votar o no aparecer como parte. Si las pruebas muestran que el administrador promovió, orientó o se benefició mediante un familiar, un tercero o una sociedad vinculada, la responsabilidad no desaparece. La Superintendencia de Sociedades ha reconocido que el conflicto puede configurarse aunque el administrador no sea formalmente la contraparte, por ejemplo si tiene una participación económica relevante en la sociedad con la que contrata la compañía.",
            "“Through another person” is broad. It is not enough not to sign, not to vote or not to appear as a party. If the evidence shows the manager promoted, steered or benefited through a relative, a third party or a related company, liability does not disappear. The Superintendence of Companies has recognized that a conflict can exist even if the manager is not formally the counterparty, for example where the manager holds a relevant economic stake in the company the managed company contracts with."
          ),
          bi(
            "Ante un posible conflicto, el administrador debe abstenerse, revelar la situación de manera completa y dar al máximo órgano toda la información relevante. La autorización solo procede si el acto no perjudica el interés social. Desconocer el procedimiento puede llevar, según el caso, a nulidad absoluta, restitución de beneficios, indemnización y las demás sanciones del régimen. La lealtad se examina en la realidad económica de la operación, no solo en quién aparece en el documento.",
            "Facing a possible conflict, the manager must abstain, disclose the situation fully and give the highest body all relevant information. Authorization is available only if the act does not harm the company’s interest. Skipping the procedure can lead, depending on the case, to absolute nullity, restitution of benefits, damages and the other sanctions of the regime. Loyalty is tested against the economic reality of the deal, not only against who appears on the document."
          ),
        ],
      },
    ],
    takeaways: [
      bi(
        "Lealtad es anteponer el interés social al propio.",
        "Loyalty means putting the company’s interest first."
      ),
      bi(
        "El conflicto existe con riesgo real; no hace falta probar el resultado.",
        "A conflict exists with a real risk; the outcome need not be proved."
      ),
      bi(
        "Que firme otra persona no borra al administrador que está detrás.",
        "Someone else signing does not erase the manager behind the deal."
      ),
    ],
  },
];
