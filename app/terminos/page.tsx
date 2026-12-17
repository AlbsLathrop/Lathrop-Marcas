import type { Metadata } from 'next'
import { LegalPage, Section, List } from '@/components/legal/LegalLayout'

export const metadata: Metadata = {
  title: 'Términos de Uso · Lathrop Marcas',
  description: 'Condiciones de uso del sitio lathropmarcas.cl y alcance de la información publicada.',
  alternates: { canonical: '/terminos' },
}

const CORREO = 'alberto@lathropmarcas.cl'

export default function Terminos() {
  return (
    <LegalPage
      title="Términos de Uso"
      version={
        <>
          Versión 1.0 · Vigente desde el 17 de diciembre de 2026
        </>
      }
    >
      <p>
        Estos términos regulan el uso del sitio lathropmarcas.cl. Al navegarlo aceptas estas condiciones. Si no estás de acuerdo con ellas, te
        pido no usar el sitio.
      </p>

      <Section title="1. Quién publica este sitio">
        <p>
          El sitio es de Lathrop y Lathrop Abogados Limitada, RUT 77.706.004-K, con domicilio en Espoz 3355, 101A, Vitacura,
          Santiago de Chile, que presta servicios de asesoría en propiedad industrial bajo el nombre Lathrop Marcas, a cargo del
          abogado Alberto Lathrop.
        </p>
      </Section>

      <Section title="2. La información del sitio no es asesoría legal">
        <p>
          Los textos, ejemplos y preguntas frecuentes tienen fines informativos y generales. No reemplazan el análisis de tu caso: cada marca
          depende de su nombre, su rubro, sus clases y las marcas que ya existen. No tomes decisiones solo con lo que leas aquí.
        </p>
      </Section>

      <Section title="3. Cuándo empieza la relación profesional">
        <p>
          Escribirme por WhatsApp, por correo o por el formulario no crea una relación abogado-cliente. La primera conversación es sin
          compromiso. La relación profesional comienza cuando aceptas por escrito una propuesta de servicios y se cumplen las condiciones que
          esa propuesta indique.
        </p>
      </Section>

      <Section title="4. Precios, plazos y garantía de segundo intento">
        <List>
          <li>
            El sitio no publica honorarios. Cada propuesta indica por separado mis honorarios y las tasas del INAPI, y su plazo de vigencia.
          </li>
          <li>
            El registro de una marca lo decide el INAPI y, en su caso, el Tribunal de Propiedad Industrial. Nadie puede garantizar el
            resultado.
          </li>
          <li>
            Los plazos indicados en el sitio, como «6 a 8 meses», son referenciales. Dependen de los tiempos del INAPI, de la clase, de las
            observaciones y de las oposiciones que se presenten.
          </li>
          <li>
            La garantía de segundo intento significa que, si el INAPI rechaza la solicitud y volvemos a presentarla, no pagas mis honorarios de
            nuevo. Las tasas del INAPI de la nueva solicitud son de tu cargo. Sus condiciones exactas son las que fije la propuesta que aceptes.
          </li>
        </List>
      </Section>

      <Section title="5. Cifras, casos y testimonios">
        <List>
          <li>
            Las cifras del sitio provienen de datos públicos del INAPI procesados en mi software Markea, con la fecha de corte que se indica
            junto a cada una.
          </li>
          <li>Las pantallas de Markea que aparecen en el sitio son vistas ilustrativas, con marcas inventadas.</li>
          <li>
            Los casos, logos y testimonios son de clientes reales y se publican con su autorización. Muestran resultados de casos concretos y
            no aseguran el mismo resultado en el tuyo.
          </li>
        </List>
      </Section>

      <Section title="6. Propiedad intelectual">
        <p>
          El nombre y el logo de Lathrop Marcas, los textos, el diseño y el software Markea son de su titular o se usan con autorización. Los
          logos de clientes pertenecen a sus respectivos dueños. No puedes copiarlos, modificarlos ni usarlos con fines comerciales sin
          autorización escrita.
        </p>
      </Section>

      <Section title="7. Enlaces a otros servicios">
        <p>
          El sitio enlaza a servicios de terceros, como WhatsApp, Google, YouTube e Instagram. Esos servicios tienen sus propios términos y
          políticas de privacidad, y no respondo por su contenido ni su funcionamiento.
        </p>
      </Section>

      <Section title="8. Uso adecuado del sitio">
        <p>
          Te pido no usar el sitio ni el formulario para enviar información falsa, contenido ilícito o datos de terceros sin su autorización,
          ni intentar afectar su funcionamiento.
        </p>
      </Section>

      <Section title="9. Responsabilidad">
        <p>
          Procuro que el sitio esté disponible y que su información esté al día, pero puede tener interrupciones o contenido desactualizado.
          Lo anterior es sin perjuicio de los derechos que te otorgue la Ley N° 19.496 sobre Protección de los Derechos de los Consumidores,
          cuando corresponda.
        </p>
      </Section>

      <Section title="10. Datos personales">
        <p>
          El tratamiento de tus datos se rige por la{' '}
          <a className="font-medium text-azure underline" href="/privacidad">
            Política de Privacidad
          </a>
          .
        </p>
      </Section>

      <Section title="11. Ley aplicable y cambios">
        <p>
          Estos términos se rigen por las leyes de Chile. Cualquier controversia se someterá a los tribunales ordinarios de justicia de
          Santiago, sin perjuicio de los derechos que la ley te reconozca para demandar en tu domicilio. Puedo actualizar
          estos términos; la versión vigente es siempre la publicada en esta página.
        </p>
      </Section>

      <Section title="12. Contacto">
        <p>
          Para consultas sobre estos términos, escríbeme a{' '}
          <a className="font-medium text-azure underline" href={`mailto:${CORREO}`}>
            {CORREO}
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  )
}
