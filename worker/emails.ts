// Email templates. Table layout + inline styles so they render in Gmail, Outlook and Apple Mail.

export type Lang = 'it' | 'en' | 'es';
export interface Submission { lang: Lang; name: string; email: string; company: string; service: string; message: string; siteUrl?: string; competitors?: string }

const C = { dark: '#38431a', olive: '#63712c', light: '#f6f7ee', line: '#e5e7d8', text: '#3a3a35', muted: '#77776e' };
const COMPANY = 'OLIVEE SRLS · Via Roma 56, 57126 Livorno (LI) · P.IVA IT02045420490';

const T = {
  it: {
    subject: 'Abbiamo ricevuto il suo messaggio · OLIVEE',
    preheader: 'Grazie per averci scritto: le rispondiamo entro un giorno lavorativo.',
    hello: (n: string) => `Gentile ${n},`,
    p1: 'grazie per averci scritto. Abbiamo ricevuto la sua richiesta e le risponderemo <strong>entro un giorno lavorativo</strong>, con qualche domanda per capire meglio le sue esigenze oppure con una prima proposta.',
    p2: 'Se vuole aggiungere dettagli, file o link utili, può rispondere direttamente a questa email.',
    recap: 'Riepilogo della sua richiesta',
    service: 'Servizio', company: 'Azienda', message: 'Messaggio', site: 'Sito', competitors: 'Concorrenti',
    sign: 'A presto,',
    cta: 'Visita il sito',
    why: 'Riceve questa email perché ha compilato il modulo contatti su olivee.dev.',
  },
  en: {
    subject: 'We received your message · OLIVEE',
    preheader: 'Thank you for writing to us: we will reply within one business day.',
    hello: (n: string) => `Hi ${n},`,
    p1: 'Thank you for getting in touch. We have received your request and will reply <strong>within one business day</strong>, either with a few questions to understand your needs or with a first proposal.',
    p2: 'If you would like to add details, files or useful links, simply reply to this email.',
    recap: 'Summary of your request',
    service: 'Service', company: 'Company', message: 'Message', site: 'Website', competitors: 'Competitors',
    sign: 'Talk soon,',
    cta: 'Visit our website',
    why: 'You are receiving this email because you filled in the contact form on olivee.dev.',
  },
  es: {
    subject: 'Hemos recibido su mensaje · OLIVEE',
    preheader: 'Gracias por escribirnos: le responderemos en un día hábil.',
    hello: (n: string) => `Hola ${n}:`,
    p1: 'Gracias por escribirnos. Hemos recibido su solicitud y le responderemos <strong>en un día hábil</strong>, con algunas preguntas para entender mejor lo que necesita o con una primera propuesta.',
    p2: 'Si desea añadir detalles, archivos o enlaces útiles, puede responder directamente a este email.',
    recap: 'Resumen de su solicitud',
    service: 'Servicio', company: 'Empresa', message: 'Mensaje', site: 'Sitio web', competitors: 'Competidores',
    sign: 'Hasta pronto,',
    cta: 'Visite nuestro sitio',
    why: 'Recibe este email porque completó el formulario de contacto en olivee.dev.',
  },
} as const;

export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
const nl2br = (s: string) => esc(s).replace(/\r?\n/g, '<br>');

function row(label: string, value: string): string {
  if (!value) return '';
  return `<tr><td style="padding:10px 0;border-top:1px solid ${C.line};font:600 13px/1.4 Arial,Helvetica,sans-serif;color:${C.muted};width:110px;vertical-align:top">${esc(label)}</td>
<td style="padding:10px 0;border-top:1px solid ${C.line};font:14px/1.5 Arial,Helvetica,sans-serif;color:${C.text}">${value}</td></tr>`;
}

function layout(lang: Lang, site: string, preheader: string, body: string, footerNote: string): string {
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>OLIVEE</title></head>
<body style="margin:0;padding:0;background:${C.light}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.light}"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid ${C.line}">
<tr><td style="padding:28px 36px 20px"><a href="${site}/${lang}/"><img src="${site}/email/olivee-logo.png" width="150" alt="OLIVEE" style="display:block;border:0;width:150px;height:auto"></a></td></tr>
<tr><td style="height:4px;background:${C.olive};line-height:4px;font-size:0">&nbsp;</td></tr>
<tr><td style="padding:28px 36px 8px">${body}</td></tr>
<tr><td style="padding:20px 36px 28px;background:${C.light};font:12px/1.6 Arial,Helvetica,sans-serif;color:${C.muted}">
<a href="${site}/${lang}/" style="color:${C.olive};text-decoration:none;font-weight:bold">olivee.dev</a> · <a href="mailto:info@olivee.dev" style="color:${C.olive};text-decoration:none">info@olivee.dev</a><br>${COMPANY}${footerNote ? `<br><span style="color:#9a9a90">${esc(footerNote)}</span>` : ''}
</td></tr></table></td></tr></table></body></html>`;
}

export function confirmationEmail(s: Submission, site: string) {
  const t = T[s.lang];
  const p = (html: string) => `<p style="margin:0 0 16px;font:15px/1.6 Arial,Helvetica,sans-serif;color:${C.text}">${html}</p>`;
  const body = `
${p(esc(t.hello(s.name)))}
${p(t.p1)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 20px;background:${C.light};border-radius:10px"><tr><td style="padding:16px 20px">
<p style="margin:0 0 6px;font:bold 13px/1.4 Arial,Helvetica,sans-serif;color:${C.dark};text-transform:uppercase;letter-spacing:.5px">${esc(t.recap)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${row(t.service, esc(s.service))}${row(t.company, esc(s.company))}${row(t.site, esc(s.siteUrl ?? ''))}${row(t.message, nl2br(s.message))}${row(t.competitors, nl2br(s.competitors ?? ''))}
</table></td></tr></table>
${p(t.p2)}
${p(`${esc(t.sign)}<br><strong style="color:${C.dark}">Andrea Bianchi</strong><br><span style="color:${C.muted}">OLIVEE</span>`)}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px"><tr><td style="background:${C.olive};border-radius:8px">
<a href="${site}/${s.lang}/" style="display:inline-block;padding:12px 22px;font:bold 14px Arial,Helvetica,sans-serif;color:#ffffff;text-decoration:none">${esc(t.cta)}</a></td></tr></table>`;
  const text = `${t.hello(s.name)}\n\n${t.p1.replace(/<[^>]+>/g, '')}\n\n${t.recap}\n${t.service}: ${s.service}\n${s.company ? `${t.company}: ${s.company}\n` : ''}${s.siteUrl ? `${t.site}: ${s.siteUrl}\n` : ''}${t.message}:\n${s.message}${s.competitors ? `\n${t.competitors}:\n${s.competitors}` : ''}\n\n${t.p2}\n\n${t.sign}\nAndrea Bianchi\nOLIVEE · ${site}\n\n${COMPANY}`;
  return { subject: t.subject, html: layout(s.lang, site, t.preheader, body, t.why), text };
}

export function notificationEmail(s: Submission, site: string) {
  const subject = `${s.siteUrl ? 'Richiesta analisi SEO' : 'Nuovo contatto dal sito'}: ${s.name}${s.company ? ` (${s.company})` : ''} · ${s.lang.toUpperCase()}`;
  const body = `
<p style="margin:0 0 16px;font:bold 18px/1.4 Arial,Helvetica,sans-serif;color:${C.dark}">Nuovo messaggio dal modulo contatti</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px">
${row('Nome', esc(s.name))}${row('Email', `<a href="mailto:${esc(s.email)}" style="color:${C.olive}">${esc(s.email)}</a>`)}${row('Azienda', esc(s.company))}${row('Servizio', esc(s.service))}${row('Sito', esc(s.siteUrl ?? ''))}${row('Concorrenti', nl2br(s.competitors ?? ''))}${row('Lingua', s.lang.toUpperCase())}${row('Messaggio', nl2br(s.message))}
</table>
<p style="margin:0 0 16px;font:14px/1.6 Arial,Helvetica,sans-serif;color:${C.muted}">Rispondi a questa email per scrivere direttamente a ${esc(s.name)}. Ha già ricevuto la conferma automatica.</p>`;
  const text = `Nuovo messaggio dal modulo contatti\n\nNome: ${s.name}\nEmail: ${s.email}\nAzienda: ${s.company}\nServizio: ${s.service}\nSito: ${s.siteUrl ?? ''}\nConcorrenti: ${s.competitors ?? ''}\nLingua: ${s.lang}\n\n${s.message}`;
  return { subject, html: layout('it', site, `${s.name}: ${s.message.slice(0, 80)}`, body, ''), text };
}
