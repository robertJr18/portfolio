import { profile } from "@/content/profile";

/** Fecha de entrada en vigencia. Es también la versión que se guarda con cada autorización. */
export const policyVersion = "2026-12-29";

/** Un párrafo, o una lista si es un arreglo. */
type Block = string | string[];

export interface Policy {
  title: string;
  updated: string;
  /** Ruta del PDF en public/. Se vuelve a crear con `npm run pdf`. */
  pdf: string;
  sections: { title: string; body: Block[] }[];
}

const { name, email, city, phone } = profile;

const es: Policy = {
  title: "Política de tratamiento de datos personales",
  updated: "Vigente desde el 29 de diciembre de 2026",
  pdf: "/politica-de-datos.pdf",
  sections: [
    {
      title: "Sobre esta política",
      body: [
        "Este documento explica cómo se tratan los datos personales que se recogen en este sitio. Se rige por la Ley 1581 de 2012 y el Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015.",
        "Los datos del responsable están al final.",
      ],
    },
    {
      title: "Datos que se recogen",
      body: [
        "Al enviar una solicitud desde el sitio se recogen los siguientes datos.",
        [
          "Nombre y correo electrónico.",
          "Número de WhatsApp, solo si usted decide escribirlo.",
          "Respuestas de la encuesta y el mensaje que quiera agregar.",
          "Fecha de envío, idioma y versión de esta política que aceptó.",
        ],
        "No se piden datos sensibles, como los de salud, religión, orientación política o biométricos. Le pedimos no incluirlos en el mensaje.",
        "El sitio no usa cookies de publicidad ni de seguimiento. Solo guarda en su navegador el idioma elegido y, mientras la pestaña esté abierta, las respuestas que aún no ha enviado.",
      ],
    },
    {
      title: "Para qué se usan",
      body: [
        "Los datos se almacenan, consultan, usan y eliminan únicamente con estas finalidades.",
        [
          "Responder su solicitud y comunicarse con usted por correo o WhatsApp.",
          "Entender lo que necesita y preparar una propuesta.",
          "Hacer seguimiento a la solicitud y, si se contrata, desarrollar el proyecto.",
          "Atender sus consultas y reclamos, y cumplir obligaciones legales.",
        ],
        "Los datos no se venden, no se alquilan y no se usan para enviar publicidad.",
      ],
    },
    {
      title: "Autorización",
      body: [
        "La autorización se otorga al marcar la casilla del formulario antes de enviarlo. Sin ella la solicitud no se envía. Como prueba se conservan la fecha y la versión de la política aceptada.",
      ],
    },
    {
      title: "Dónde se guardan y quién los trata",
      body: [
        "Solo el responsable consulta las solicitudes, con usuario y contraseña. Para que el sitio funcione se usan proveedores que tratan los datos por cuenta del responsable o prestan el medio de comunicación.",
        [
          "Supabase, donde se guarda la base de datos de solicitudes.",
          "Vercel, que aloja el sitio y puede registrar datos técnicos como la dirección IP.",
          "Google, por el servicio de correo Gmail.",
          "WhatsApp, si usted dejó su número o escribe por ese medio.",
        ],
        "Estos proveedores pueden tener sus servidores fuera de Colombia, principalmente en Estados Unidos. Al aceptar esta política usted autoriza de forma expresa que sus datos se envíen y se guarden allí para las finalidades descritas.",
        "Fuera de estos casos, los datos solo se entregan a una autoridad que los solicite conforme a la ley.",
      ],
    },
    {
      title: "Seguridad",
      body: [
        "La información viaja cifrada, el acceso a la base de datos está restringido y se aplican medidas razonables para evitar su pérdida, alteración o consulta no autorizada.",
      ],
    },
    {
      title: "Cuánto tiempo se conservan",
      body: [
        "Las solicitudes que no se convierten en un proyecto se eliminan a más tardar un año y un mes después de haberse enviado.",
        "Si se convierten en un proyecto, los datos se conservan mientras dure la relación y durante el tiempo que exijan las obligaciones legales o contractuales.",
        "La base de datos estará vigente mientras el sitio reciba solicitudes.",
      ],
    },
    {
      title: "Sus derechos",
      body: [
        "Como titular de los datos usted puede ejercer estos derechos.",
        [
          "Conocer, actualizar y rectificar sus datos.",
          "Pedir prueba de la autorización que otorgó.",
          "Saber qué uso se les ha dado.",
          "Acceder a ellos de forma gratuita.",
          "Revocar la autorización o pedir que se eliminen, salvo que exista un deber legal o contractual de conservarlos.",
          "Presentar una queja ante la Superintendencia de Industria y Comercio, después de haber hecho la consulta o el reclamo al responsable.",
        ],
      ],
    },
    {
      title: "Cómo ejercerlos",
      body: [
        `Escriba a ${email} o comuníquese al ${phone}. Indique su nombre, el dato de contacto que usó en la solicitud y qué necesita. El trámite es gratuito y se podrá pedir información para confirmar su identidad.`,
        [
          "Consultas. Se responden en un máximo de 10 días hábiles. Si no es posible, se le informará el motivo y la nueva fecha, que no pasará de 5 días hábiles más.",
          "Reclamos para corregir, actualizar o eliminar datos, o para revocar la autorización. Se responden en un máximo de 15 días hábiles. Si no es posible, se le informará el motivo y la nueva fecha, que no pasará de 8 días hábiles más.",
        ],
        "Si al reclamo le falta información, se le pedirá dentro de los 5 días siguientes a su recepción. Si pasan dos meses sin respuesta, se entenderá que desistió.",
      ],
    },
    {
      title: "Menores de edad",
      body: [
        "El formulario está dirigido a personas mayores de 18 años. Si se detectan datos de un menor enviados sin autorización de su representante legal, se eliminarán.",
      ],
    },
    {
      title: "Cambios a esta política",
      body: [
        "Los cambios se publicarán en esta misma página con su nueva fecha. Si cambian el responsable o las finalidades, se avisará antes por correo a los titulares y, cuando corresponda, se pedirá una nueva autorización.",
      ],
    },
    {
      title: "Responsable del tratamiento",
      body: [
        `${name} es el responsable de los datos personales que se recogen en robertgonzalez.lat. También es la persona que atiende las peticiones, consultas y reclamos sobre ellos.`,
        [`Domicilio: ${city}`, `Correo electrónico: ${email}`, `Teléfono: ${phone}`],
      ],
    },
  ],
};

const en: Policy = {
  title: "Personal data processing policy",
  updated: "In force since December 29, 2026",
  pdf: "/data-policy.pdf",
  sections: [
    {
      title: "About this policy",
      body: [
        "This document explains how the personal data collected on this site is processed. It is governed by Colombian Law 1581 of 2012 and Decree 1377 of 2013, compiled in Decree 1074 of 2015.",
        "This is a translation. If there is any difference, the Spanish version prevails. The controller's details are at the end.",
      ],
    },
    {
      title: "Data collected",
      body: [
        "When you send a request from the site, the following data is collected.",
        [
          "Name and email address.",
          "WhatsApp number, only if you choose to enter it.",
          "Survey answers and any message you want to add.",
          "Date sent, language and the version of this policy you accepted.",
        ],
        "No sensitive data is requested, such as health, religion, political views or biometrics. Please do not include it in your message.",
        "The site uses no advertising or tracking cookies. It only stores in your browser the language you chose and, while the tab is open, the answers you have not sent yet.",
      ],
    },
    {
      title: "What it is used for",
      body: [
        "Data is stored, consulted, used and deleted only for these purposes.",
        [
          "To answer your request and contact you by email or WhatsApp.",
          "To understand what you need and prepare a proposal.",
          "To follow up on the request and, if you hire the service, develop the project.",
          "To handle your queries and claims, and comply with legal obligations.",
        ],
        "Data is not sold, rented or used to send advertising.",
      ],
    },
    {
      title: "Authorization",
      body: [
        "You give authorization by ticking the box in the form before sending it. Without it, the request is not sent. The date and the version of the policy you accepted are kept as proof.",
      ],
    },
    {
      title: "Where it is stored and who processes it",
      body: [
        "Only the controller can view the requests, with a username and password. The site relies on providers that process the data on the controller's behalf or provide the means of communication.",
        [
          "Supabase, which stores the database of requests.",
          "Vercel, which hosts the site and may log technical data such as the IP address.",
          "Google, for the Gmail email service.",
          "WhatsApp, if you left your number or write through it.",
        ],
        "These providers may have servers outside Colombia, mainly in the United States. By accepting this policy you expressly authorize your data to be sent and stored there for the purposes described.",
        "Apart from these cases, data is only handed over to an authority that requests it in accordance with the law.",
      ],
    },
    {
      title: "Security",
      body: [
        "Information travels encrypted, access to the database is restricted, and reasonable measures are applied to prevent its loss, alteration or unauthorized access.",
      ],
    },
    {
      title: "How long it is kept",
      body: [
        "Requests that do not become a project are deleted no later than one year and one month after they were sent.",
        "If they become a project, the data is kept while the relationship lasts and for as long as legal or contractual obligations require.",
        "The database will be in use for as long as the site receives requests.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "As the owner of the data, you have these rights.",
        [
          "To know, update and correct your data.",
          "To request proof of the authorization you gave.",
          "To know how it has been used.",
          "To access it free of charge.",
          "To revoke the authorization or request deletion, unless there is a legal or contractual duty to keep the data.",
          "To file a complaint with the Superintendencia de Industria y Comercio of Colombia, after submitting the query or claim to the controller.",
        ],
      ],
    },
    {
      title: "How to exercise them",
      body: [
        `Write to ${email} or contact ${phone}. Include your name, the contact detail you used in the request and what you need. The process is free, and you may be asked for information to confirm your identity.`,
        [
          "Queries. Answered within 10 business days. If that is not possible, you will be told why and given a new date, no more than 5 business days later.",
          "Claims to correct, update or delete data, or to revoke the authorization. Answered within 15 business days. If that is not possible, you will be told why and given a new date, no more than 8 business days later.",
        ],
        "If a claim is missing information, you will be asked for it within 5 days of its receipt. If two months go by without a reply, the claim will be considered withdrawn.",
      ],
    },
    {
      title: "Minors",
      body: [
        "The form is intended for people over 18. If data from a minor is found to have been sent without authorization from their legal representative, it will be deleted.",
      ],
    },
    {
      title: "Changes to this policy",
      body: [
        "Changes will be published on this same page with their new date. If the controller or the purposes change, data owners will be notified by email beforehand and, where applicable, a new authorization will be requested.",
      ],
    },
    {
      title: "Data controller",
      body: [
        `${name} is responsible for the personal data collected at robertgonzalez.lat, and is also the person who handles requests, queries and claims about it.`,
        [`Location: ${city}`, `Email: ${email}`, `Phone: ${phone}`],
      ],
    },
  ],
};

export const policy = { es, en };
