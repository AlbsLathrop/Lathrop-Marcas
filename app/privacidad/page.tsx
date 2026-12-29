import type { Metadata } from 'next'
import { LegalPage, Section, List } from '@/components/legal/LegalLayout'

export const metadata: Metadata = {
  title: 'Política de Privacidad · Lathrop Marcas',
  description: 'Cómo Lathrop Marcas trata tus datos personales, para qué los usa, con quién los comparte y cómo ejercer tus derechos.',
  alternates: { canonical: '/privacidad' },
}

const CORREO = 'alberto@lathropmarcas.cl'

export default function Privacidad() {
  return (
    <LegalPage
      title="Política de Privacidad"
      version={
        <>
          Versión 1.1 · Vigente desde el 29 de diciembre de 2026
        </>
      }
    >
      <p>
        Esta política explica qué datos personales trato cuando visitas lathropmarcas.cl, me escribes o contratas mis servicios, para qué los
        uso, con quién los comparto y cómo puedes ejercer tus derechos. Se rige por la Ley N° 19.628 sobre Protección de la Vida Privada,
        modificada por la Ley N° 21.719.
      </p>

      <Section title="1. Quién es responsable de tus datos">
        <p>
          El responsable del tratamiento es Lathrop y Lathrop Abogados Limitada, RUT 77.706.004-K, con domicilio en Espoz 3355, 101A,
          Vitacura, Santiago de Chile, que presta sus servicios bajo el nombre Lathrop Marcas, representado por el abogado Alberto Lathrop (en adelante, «el Responsable»).
        </p>
        <p>
          Para cualquier consulta sobre tus datos, escríbeme a{' '}
          <a className="font-medium text-azure underline" href={`mailto:${CORREO}`}>
            {CORREO}
          </a>
          .
        </p>
      </Section>

      <Section title="2. Qué datos trato y de dónde vienen">
        <p>
          <strong className="text-ink">Datos que tú me entregas.</strong>
        </p>
        <List>
          <li>En el formulario del sitio: nombre, nombre de tu marca, rubro, si ya vendes con esa marca, teléfono y correo.</li>
          <li>
            En el buscador de marcas del sitio: nombre, WhatsApp, correo si lo das, el nombre de tu marca, a qué se dedica y el resultado de
            la búsqueda (las clases revisadas y el nivel de riesgo).
          </li>
          <li>Por WhatsApp o correo: tu número o dirección, el nombre de tu perfil, lo que me escribas y los documentos que me envíes.</li>
          <li>
            Si contratas: los datos necesarios para presentar la solicitud ante el INAPI y para emitir tu boleta o factura (por ejemplo,
            nombre o razón social, RUT, domicilio y datos de la marca).
          </li>
        </List>
        <p>
          <strong className="text-ink">Datos que se generan al usar el sitio.</strong>
        </p>
        <List>
          <li>
            El origen de tu visita (por ejemplo, desde qué anuncio o sitio llegaste y en qué página entraste). Se guarda en tu propio navegador
            y se envía junto con el formulario si lo completas.
          </li>
          <li>Datos de navegación que registra el Píxel de Meta (ver sección 8).</li>
          <li>Registros técnicos del servidor que aloja el sitio, como dirección IP, tipo de navegador y fecha de la visita.</li>
          <li>
            Si usas el buscador de marcas, una huella cifrada de tu dirección IP (no la dirección misma), solo para limitar el número de
            búsquedas y evitar abusos.
          </li>
        </List>
        <p>
          <strong className="text-ink">Fuentes de acceso público.</strong> Para analizar tu marca consulto los registros públicos del INAPI y
          del Tribunal de Propiedad Industrial.
        </p>
        <p>No necesito datos sensibles (como salud, religión u orientación sexual) para prestar mis servicios. Te pido no enviarlos.</p>
      </Section>

      <Section title="3. Para qué uso tus datos y con qué base legal">
        <List>
          <li>
            <strong className="text-ink">Responder tu consulta y prepararte una propuesta.</strong> Base: medidas precontractuales que tú
            solicitas.
          </li>
          <li>
            <strong className="text-ink">Prestar el servicio que contrates</strong> (búsqueda y análisis, presentación ante el INAPI, defensa,
            vigilancia y actualizaciones del estado de tu marca). Base: ejecución del contrato.
          </li>
          <li>
            <strong className="text-ink">Emitir boletas o facturas y llevar la contabilidad.</strong> Base: cumplimiento de obligaciones
            legales.
          </li>
          <li>
            <strong className="text-ink">Hacerte seguimiento si me consultaste y no hemos cerrado</strong>, por el mismo canal que usaste.
            Base: mi interés legítimo en responder y dar continuidad a tu consulta. Puedes pedirme que no te escriba más en cualquier momento.
          </li>
          <li>
            <strong className="text-ink">Medir el resultado de mis anuncios y de las visitas al sitio.</strong> Base: mi interés legítimo en saber qué anuncios funcionan y no gastar en los que no sirven. Solo mido visitas y
            contactos que llegan desde mis anuncios; no armo perfiles tuyos. Puedes oponerte cuando quieras, como explico en la sección 8.
          </li>
          <li>
            <strong className="text-ink">Defender mis derechos</strong> ante tribunales u organismos públicos, si fuera necesario. Base:
            interés legítimo y ejercicio de acciones legales.
          </li>
        </List>
        <p>Lo que me cuentes sobre tu caso está protegido además por el secreto profesional que rige a los abogados.</p>
      </Section>

      <Section title="4. Respuestas automáticas por WhatsApp">
        <p>
          Algunas respuestas iniciales por WhatsApp pueden ser enviadas por un asistente automatizado que usa inteligencia artificial para
          responder dudas frecuentes y ordenar tu consulta. Ese asistente no toma decisiones que te produzcan efectos jurídicos: el análisis de
          tu marca y la propuesta los reviso y decido yo. Si prefieres hablar solo conmigo, dímelo en el chat.
        </p>
        <p>
          El buscador de marcas del sitio también es automático: una inteligencia artificial elige las clases según lo que describes y el
          sistema compara tu marca con la base pública del INAPI. Es una búsqueda básica y orientativa: no es asesoría legal ni reemplaza el
          Informe Marcario, que reviso yo.
        </p>
      </Section>

      <Section title="5. Con quién comparto tus datos">
        <p>No vendo ni arriendo tus datos. Los comparto solo con:</p>
        <List>
          <li>
            <strong className="text-ink">Organismos públicos</strong>, cuando el servicio lo requiere: el INAPI y el Tribunal de Propiedad
            Industrial (donde la información de la solicitud y del titular es pública por ley) y el Servicio de Impuestos Internos.
          </li>
          <li>
            <strong className="text-ink">Proveedores que me ayudan a operar</strong> y que tratan los datos por encargo mío: Meta Platforms
            (WhatsApp y Píxel de Meta), Vercel (alojamiento del sitio), n8n (automatización del formulario), Notion (registro de consultas),
            Supabase (base de datos de mi software Markea), Anthropic (inteligencia artificial del buscador de marcas y del asistente de WhatsApp), Telegram (avisos internos de nuevas consultas) y Google (correo y documentos).
          </li>
        </List>
      </Section>

      <Section title="6. Transferencias internacionales">
        <p>
          Varios de esos proveedores almacenan o procesan datos fuera de Chile, principalmente en Estados Unidos, la Unión Europea e India. En
          esos casos, la transferencia se hace bajo los términos de tratamiento de datos y las garantías contractuales que ofrece cada
          proveedor, como las cláusulas contractuales tipo, o hacia países que la autoridad declare con un nivel adecuado de protección.
        </p>
      </Section>

      <Section title="7. Cuánto tiempo guardo tus datos">
        <List>
          <li>Consultas que no terminan en un servicio: hasta 24 meses desde el último contacto.</li>
          <li>
            Clientes: mientras dure el servicio y la vigilancia de tu marca, y después durante los plazos que exige la ley, como los plazos
            tributarios de conservación de documentos.
          </li>
          <li>El origen de tu visita queda en tu navegador hasta que borres los datos del sitio.</li>
        </List>
        <p>Cumplidos esos plazos, elimino los datos o los dejo anonimizados.</p>
      </Section>

      <Section title="8. Cookies, Píxel de Meta y almacenamiento en tu navegador">
        <List>
          <li>
            <strong className="text-ink">Píxel de Meta:</strong> registra visitas y contactos que vienen de mis anuncios en Facebook e
            Instagram, para medir y mejorar esos anuncios. Usa cookies de Meta y se basa en mi interés legítimo. No uso el sitio para armar perfiles tuyos ni
            comparto tus datos con otros anunciantes. Si no quieres que se use contigo, tienes tres caminos: escribirme a mi correo pidiéndolo;
            desactivar en tu cuenta de Facebook o Instagram el uso de actividad de otros sitios para anuncios (Centro de cuentas,
            Preferencias de anuncios); o bloquear las cookies de terceros en tu navegador. El sitio funciona igual en todos los casos.
          </li>
          <li>
            <strong className="text-ink">Origen de la visita:</strong> el sitio guarda en tu navegador (almacenamiento local) desde qué anuncio
            o página llegaste. No te identifica por sí solo.
          </li>
          <li>
            <strong className="text-ink">Videos:</strong> los testimonios se reproducen desde YouTube en modo de privacidad mejorada, y solo
            cuando tú los abres.
          </li>
        </List>
      </Section>

      <Section title="9. Tus derechos">
        <p>Tienes derecho a:</p>
        <List>
          <li>
            <strong className="text-ink">Acceso:</strong> saber qué datos tuyos trato, para qué y con quién los comparto.
          </li>
          <li>
            <strong className="text-ink">Rectificación:</strong> corregir datos inexactos o incompletos.
          </li>
          <li>
            <strong className="text-ink">Supresión:</strong> pedir que los elimine cuando ya no sean necesarios o no exista base para tratarlos.
          </li>
          <li>
            <strong className="text-ink">Oposición:</strong> oponerte a un tratamiento, incluido el seguimiento comercial y las decisiones
            basadas solo en tratamiento automatizado.
          </li>
          <li>
            <strong className="text-ink">Portabilidad:</strong> recibir tus datos en un formato de uso común.
          </li>
          <li>
            <strong className="text-ink">Bloqueo:</strong> pedir que suspenda temporalmente su tratamiento.
          </li>
          <li>
            <strong className="text-ink">Retirar tu consentimiento</strong> cuando el tratamiento se base en él, sin afectar lo hecho antes.
          </li>
        </List>
        <p>
          Para ejercerlos, escríbeme a{' '}
          <a className="font-medium text-azure underline" href={`mailto:${CORREO}`}>
            {CORREO}
          </a>{' '}
          con el asunto «Datos personales», indicando qué derecho quieres ejercer y un dato que me permita confirmar que eres el titular. Es
          gratuito. Te responderé dentro de 30 días corridos, plazo que puedo extender una sola vez por otros 30 si el caso lo requiere,
          avisándote.
        </p>
        <p>Si rechazo tu solicitud o no te respondo dentro de plazo, puedes reclamar ante la Agencia de Protección de Datos Personales.</p>
      </Section>

      <Section title="10. Seguridad">
        <p>
          Uso medidas técnicas y organizativas razonables para proteger tus datos: acceso restringido a lo que cada tarea necesita, cuentas
          protegidas y proveedores con estándares de seguridad reconocidos. Ningún sistema es infalible; si ocurre una vulneración que afecte
          tus datos, lo informaré según exige la ley.
        </p>
      </Section>

      <Section title="11. Menores de edad">
        <p>Mis servicios están dirigidos a personas adultas y empresas. No trato a sabiendas datos de menores de 14 años.</p>
      </Section>

      <Section title="12. Cambios a esta política">
        <p>
          Puedo actualizar esta política. Cada versión indica su número y fecha de vigencia, y la vigente es siempre la publicada en esta
          página.
        </p>
      </Section>
    </LegalPage>
  )
}
