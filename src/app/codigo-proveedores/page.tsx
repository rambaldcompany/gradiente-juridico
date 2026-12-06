import { LegalDoc, LegalHeading } from "@/components/legal-doc";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Integridad y cumplimiento",
  description:
    "Compromiso de integridad de Gradiente Jurídico frente a clientes, proveedores, aliados y autoridades.",
  path: "/codigo-proveedores",
});

export default function IntegridadPage() {
  return (
    <LegalDoc
      kicker="Información legal"
      title="Integridad y cumplimiento"
      description="Gradiente Jurídico · Reporte: info@gradientejuridico.com"
    >
      <section>
        <LegalHeading>Compromiso</LegalHeading>
        <p className="mt-4">
          Gradiente Jurídico presta sus servicios con independencia profesional,
          buena fe y transparencia. En sus relaciones con clientes, proveedores,
          aliados, contratistas, intermediarios y autoridades, no ofrece,
          promete, autoriza, solicita ni acepta, directa o indirectamente,
          dinero, regalos, comisiones ocultas, favores u otra ventaja indebida
          para obtener o conservar un negocio, influir en una decisión, acelerar
          un trámite o recibir un trato favorable.
        </p>
        <p className="mt-4">
          Esta prohibición comprende los pagos de facilitación, incluidos pagos
          pequeños para acelerar actuaciones, y las conductas de corrupción
          pública o privada y soborno transnacional. Aplica tanto a las
          actuaciones propias como a las realizadas por personas que actúen por
          cuenta de Gradiente Jurídico. Ningún proveedor, aliado o intermediario
          puede presentarse como representante de la firma ni comprometerla sin
          autorización previa y escrita.
        </p>
      </section>
      <section>
        <LegalHeading>Pagos y atenciones</LegalHeading>
        <p className="mt-4">
          No se permiten pagos o beneficios destinados a influir indebidamente
          en servidores públicos, funcionarios judiciales o administrativos, ni
          en empleados o representantes de clientes, proveedores u otras
          organizaciones. Las invitaciones o atenciones comerciales solo se
          aceptan cuando sean legales, ocasionales, moderadas, transparentes y
          no busquen influir en una decisión. No se aceptan dinero en efectivo,
          equivalentes de dinero ni beneficios ligados a un resultado o
          decisión.
        </p>
        <p className="mt-4">
          Los clientes, proveedores y aliados deben informar cualquier conflicto
          de interés real o potencial y abstenerse de proponer pagos, beneficios
          o gestiones irregulares. Los pagos por servicios deben corresponder a
          actividades efectivamente prestadas y quedar respaldados por registros
          y soportes veraces. No se aceptan facturas falsas, pagos a terceros
          sin justificación o solicitudes para ocultar al beneficiario de un
          pago.
        </p>
      </section>
      <section>
        <LegalHeading>Cómo reportar</LegalHeading>
        <p className="mt-4">
          Si alguien solicita o propone una conducta que pueda contravenir este
          compromiso, puede reportarla a info@gradientejuridico.com, con el
          asunto “Reporte de integridad”. La responsable del tratamiento de
          datos y del canal es Helena Andrea Novoa Chávez. Gradiente Jurídico
          tratará el reporte de manera reservada, limitará su acceso en lo
          posible y no tomará represalias contra quien reporte de buena fe. Los
          incumplimientos podrán dar lugar a suspender o terminar la relación,
          conforme al contrato y a la ley.
        </p>
      </section>
    </LegalDoc>
  );
}
