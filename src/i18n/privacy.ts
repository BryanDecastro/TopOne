/** Text of the static privacy pages (/privacy/, /pt/privacy/, /es/privacy/). Build-time only: not in the browser bundle. */
import type { Locale } from '../config/business';

export interface PrivacyText {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string }[];
  contact: string;
  contactLink: string;
  back: string;
}

export const privacyText: Record<Locale, PrivacyText> = {
  en: {
    title: 'Privacy Policy',
    description: 'How the TOP ONE Car Service website handles your information.',
    updated: 'Last updated: December 15, 2026',
    intro: 'This page explains what happens to your information when you use this website.',
    sections: [
      { heading: 'Quote form', body: 'The form uses your name, phone number, vehicle and request only to prepare a message in your browser. This website does not save or receive that information. When you continue, the text is passed to WhatsApp, and TOP ONE Car Service receives it only if you press send there.' },
      { heading: 'WhatsApp and Instagram', body: 'If you contact us through WhatsApp or Instagram, the conversation takes place on those services, which belong to Meta and follow Meta’s own privacy policies.' },
      { heading: 'Map', body: 'The contact section shows a Google Maps map. When it loads, Google receives technical data such as your IP address and may use cookies, under Google’s own privacy policy.' },
      { heading: 'Hosting', body: 'This website is hosted by Vercel, which processes technical data such as IP address and browser type to deliver and protect the pages.' },
      { heading: 'Cookies and tracking', body: 'Our website code does not create cookies and has no analytics or advertising trackers. If you choose a language, that choice is saved only in your browser. You can erase it by clearing this site’s data.' },
    ],
    contact: 'Questions about your information, or about messages you sent us?',
    contactLink: 'Contact us on WhatsApp',
    back: 'Back to the website',
  },
  pt: {
    title: 'Política de Privacidade',
    description: 'Como o site da TOP ONE Car Service trata suas informações.',
    updated: 'Última atualização: 15 de dezembro de 2026',
    intro: 'Esta página explica o que acontece com suas informações quando você usa este site.',
    sections: [
      { heading: 'Formulário de orçamento', body: 'O formulário usa seu nome, telefone, veículo e pedido apenas para preparar uma mensagem no seu navegador. Este site não salva nem recebe essas informações. Ao continuar, o texto é passado para o WhatsApp, e a TOP ONE Car Service só o recebe se você tocar em enviar por lá.' },
      { heading: 'WhatsApp e Instagram', body: 'Se você falar conosco pelo WhatsApp ou Instagram, a conversa acontece nesses serviços, que pertencem à Meta e seguem as políticas de privacidade da própria Meta.' },
      { heading: 'Mapa', body: 'A seção de contato mostra um mapa do Google Maps. Quando ele carrega, o Google recebe dados técnicos, como seu endereço IP, e pode usar cookies, conforme a política de privacidade do próprio Google.' },
      { heading: 'Hospedagem', body: 'Este site é hospedado pela Vercel, que processa dados técnicos, como endereço IP e tipo de navegador, para entregar e proteger as páginas.' },
      { heading: 'Cookies e rastreamento', body: 'O código do nosso site não cria cookies e não tem rastreadores de análise ou publicidade. Se você escolher um idioma, essa escolha fica salva apenas no seu navegador. Para apagá-la, limpe os dados deste site.' },
    ],
    contact: 'Dúvidas sobre suas informações ou sobre mensagens que você nos enviou?',
    contactLink: 'Fale conosco no WhatsApp',
    back: 'Voltar ao site',
  },
  es: {
    title: 'Política de Privacidad',
    description: 'Cómo el sitio web de TOP ONE Car Service trata tu información.',
    updated: 'Última actualización: 15 de diciembre de 2026',
    intro: 'Esta página explica qué sucede con tu información cuando usas este sitio web.',
    sections: [
      { heading: 'Formulario de cotización', body: 'El formulario usa tu nombre, teléfono, vehículo y solicitud solo para preparar un mensaje en tu navegador. Este sitio no guarda ni recibe esa información. Al continuar, el texto pasa a WhatsApp, y TOP ONE Car Service solo lo recibe si tocas enviar allí.' },
      { heading: 'WhatsApp e Instagram', body: 'Si nos contactas por WhatsApp o Instagram, la conversación ocurre en esos servicios, que pertenecen a Meta y siguen las políticas de privacidad de la propia Meta.' },
      { heading: 'Mapa', body: 'La sección de contacto muestra un mapa de Google Maps. Cuando se carga, Google recibe datos técnicos, como tu dirección IP, y puede usar cookies, según la política de privacidad del propio Google.' },
      { heading: 'Alojamiento', body: 'Este sitio está alojado en Vercel, que procesa datos técnicos, como la dirección IP y el tipo de navegador, para entregar y proteger las páginas.' },
      { heading: 'Cookies y rastreo', body: 'El código de nuestro sitio no crea cookies ni tiene rastreadores de análisis o publicidad. Si eliges un idioma, esa elección se guarda solo en tu navegador. Para borrarla, elimina los datos de este sitio.' },
    ],
    contact: '¿Tienes preguntas sobre tu información o sobre mensajes que nos enviaste?',
    contactLink: 'Escríbenos por WhatsApp',
    back: 'Volver al sitio',
  },
};
