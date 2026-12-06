import Link from "next/link";
import { LegalDoc, LegalHeading } from "@/components/legal-doc";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Términos y condiciones",
  description:
    "Términos de uso del sitio y condiciones de contacto de Gradiente Jurídico.",
  path: "/terminos",
});

export default function TerminosPage() {
  return (
    <LegalDoc
      kicker="Información legal"
      title="Términos y condiciones"
      description="Versión del 2 de diciembre de 2026 · Vigente desde su publicación"
    >
      <section>
        <LegalHeading>Titular y alcance</LegalHeading>
        <p className="mt-4">
          Helena Andrea Novoa Chávez, abogada en ejercicio, C.C. 1.143.362.181,
          T.P. 270.434 del Consejo Superior de la Judicatura. Gradiente Jurídico
          es el nombre con el que presta sus servicios como persona natural.
          Domicilio: Bogotá, D.C., Colombia. Correspondencia: Calle 159 # 7-74,
          Apto. 1503, Torre 1, Bogotá, D.C. Correo: info@gradientejuridico.com.
          Teléfono y WhatsApp: +57 322 894 8551.
        </p>
        <p className="mt-4">
          www.gradientejuridico.com presenta la práctica profesional, publica
          contenidos jurídicos y permite iniciar contacto. Está dirigido a
          personas en Colombia y en el exterior que consulten sobre asuntos en
          Colombia. La navegación y la solicitud inicial de información son
          gratuitas. El sitio no tiene carrito de compra, pasarela de pago ni
          recaudo de honorarios.
        </p>
      </section>
      <section>
        <LegalHeading>Qué ocurre cuando nos escribe</LegalHeading>
        <p className="mt-4">
          Describa brevemente su necesidad e indique si hay una actuación con
          vencimiento próximo. Antes de remitir documentos reservados, espere
          confirmación del canal apropiado y de la revisión de conflictos. El
          correo, el chat y WhatsApp permiten conversar sobre disponibilidad y
          alcance. El envío inicial por sí solo no implica aceptación del
          asunto, radicación de documentos ni seguimiento de plazos. Si hay un
          término en curso, continúa corriendo mientras se acuerda la gestión.
        </p>
        <p className="mt-4">
          La asesoría o representación se concreta mediante acuerdo sobre el
          encargo. Antes de contratar se informarán la identidad de la
          profesional, alcance, entregables, honorarios, moneda, impuestos
          aplicables, tasas oficiales, gastos de terceros, forma de pago,
          duración o hitos y condiciones de terminación. Cuando proceda se
          solicitará poder. La aceptación puede constar por mensajes de datos
          conforme a la Ley, sin perjuicio de las formalidades de cada
          actuación.
        </p>
      </section>
      <section>
        <LegalHeading>Información publicada y deber profesional</LegalHeading>
        <p className="mt-4">
          Los artículos y las respuestas automáticas, cuando las haya, ofrecen
          orientación general. La decisión sobre un caso requiere evaluar
          hechos, documentos, jurisdicción y normas vigentes. La abogada actuará
          con independencia, diligencia y reserva, informará los riesgos y
          rendirá cuentas según el encargo. Los resultados que dependan de
          autoridades o terceros no pueden garantizarse. Subsisten la
          responsabilidad profesional, la calidad exigible y los derechos que la
          ley reconoce al cliente.
        </p>
      </section>
      <section>
        <LegalHeading>Derechos del usuario y reclamaciones</LegalHeading>
        <p className="mt-4">
          Cuando el cliente actúe como destinatario final en los términos de la
          Ley 1480 de 2011, incluida una persona jurídica cuya necesidad
          empresarial no esté intrínsecamente ligada a su actividad económica,
          se aplicarán las garantías imperativas que correspondan. Se respetan
          el derecho a información clara, veraz, suficiente y oportuna, las
          condiciones objetivas anunciadas, la protección frente a publicidad
          engañosa y cláusulas abusivas y la calidad exigible en servicios que
          comportan obligaciones de medio.
        </p>
        <p className="mt-4">
          Si el encargo se concluye posteriormente a distancia por correo u otro
          medio electrónico, se aplicarán las reglas de contratación a distancia
          y comercio electrónico que correspondan. La ausencia de pagos en la
          web no elimina estos derechos. Cuando proceda el retracto, el
          consumidor podrá comunicar su decisión dentro de cinco días hábiles
          desde la celebración del contrato de servicios. El artículo 47
          exceptúa los servicios cuya prestación haya comenzado con el acuerdo
          del consumidor. El solo envío de una consulta no constituye acuerdo de
          inicio anticipado.
        </p>
        <p className="mt-4">
          Si procede el retracto en comercio electrónico, se devolverán las
          sumas pagadas sin descuentos ni retenciones, dentro del máximo legal
          de quince días calendario contado desde el ejercicio del derecho y el
          cumplimiento de los requisitos legales aplicables. Las condiciones
          concretas y el canal para ejercerlo se informarán al contratar.
        </p>
        <p className="mt-4">
          Para peticiones o reclamaciones escriba a info@gradientejuridico.com
          o a la dirección de correspondencia indicada. Identifique el servicio,
          los hechos, su solicitud y el medio de respuesta. Puede acompañar los
          soportes que estime pertinentes. La reclamación directa de consumo se
          responderá dentro de los quince días hábiles siguientes a su
          recepción, con las pruebas en que se funde la respuesta. Puede acudir
          a la SIC o al juez competente conforme a sus atribuciones. Para datos
          personales rigen el procedimiento y los términos de la{" "}
          <Link href="/privacidad" className="text-primary">
            política de tratamiento de datos personales y cookies
          </Link>
          .
        </p>
      </section>
      <section>
        <LegalHeading>Clientes que se encuentran fuera de Colombia</LegalHeading>
        <p className="mt-4">
          La oferta profesional se refiere al derecho colombiano y a las normas
          internacionales o andinas aplicables al asunto. Si se requiere
          asesoramiento en otro país se acordará por separado la intervención de
          un profesional habilitado. Según el acto y la autoridad podrían
          requerirse traducción, apostilla, legalización o acreditación de
          representación. Su necesidad y costo se informarán antes de asumir esa
          gestión. Se preservan las normas imperativas y las reglas de
          jurisdicción que resulten aplicables.
        </p>
      </section>
      <section>
        <LegalHeading>Uso de artículos y del sitio</LegalHeading>
        <p className="mt-4">
          Los textos, diseños, signos y demás materiales pertenecen a sus
          respectivos titulares. Se permite consultar y compartir los enlaces
          originales. La reproducción, adaptación o explotación que exceda las
          autorizaciones concedidas o las excepciones legales requiere permiso
          del titular. Se respetan el derecho de cita, la atribución y las demás
          limitaciones aplicables conforme a la Ley 23 de 1982 y la Decisión
          Andina 351 de 1993. La referencia a autoridades y marcas de terceros
          identifica su fuente y no implica respaldo institucional.
        </p>
        <p className="mt-4">
          Utilice los canales de contacto para comunicaciones lícitas.
          Absténgase de suplantar personas, acceder sin permiso a información de
          terceros o remitir contenido malicioso. Los enlaces a autoridades y
          plataformas externas facilitan la consulta. Cada operador administra
          sus servicios y condiciones. Puede informar errores, problemas de
          acceso o dudas sobre la autoría de un contenido al correo de contacto.
        </p>
      </section>
      <section>
        <LegalHeading>Privacidad, cambios y referencias</LegalHeading>
        <p className="mt-4">
          Puede consultar la política en{" "}
          <Link href="/privacidad" className="text-primary">
            www.gradientejuridico.com/privacidad
          </Link>
          . El tratamiento para responder una solicitud y el envío de publicidad
          tienen finalidades distintas. Usted puede elegir si desea recibir
          comunicaciones comerciales y solicitar su cese por el mismo canal o
          escribiendo al correo de contacto. Se observarán los canales
          autorizados, los horarios y las restricciones aplicables de la Ley
          2300 de 2023.
        </p>
        <p className="mt-4">
          La versión publicada rige desde su divulgación. Una actualización del
          sitio no modifica por sí sola los encargos ya celebrados ni afecta
          derechos adquiridos. Las condiciones particulares se comunican en la
          propuesta o acuerdo profesional correspondiente.
        </p>
        <p className="mt-4">
          Referencias principales: Constitución Política, art. 74; Ley 1123 de
          2007, arts. 28, 31 y 34 a 37; Ley 1480 de 2011, arts. 5, 7, 23, 29,
          30, 42 a 44, 46 a 50 y 58, con sus modificaciones, incluida la Ley 2439
          de 2024; Circular Única de la SIC, título II, en lo pertinente; Ley
          527 de 1999; Decisión 351 de la Comunidad Andina. Información de la
          autoridad de consumo: sedeelectronica.sic.gov.co.
        </p>
      </section>
    </LegalDoc>
  );
}
