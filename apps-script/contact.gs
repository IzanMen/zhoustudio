/**
 * Formulario de contacto de la web (Google Apps Script).
 *
 * Recibe { name, email, idea } como JSON y te lo reenvía por email, con
 * «Responder» dirigido a quien escribió. Despliegue: ver README.md.
 */

/** Destinatario de los mensajes de la web. */
const OWNER_EMAIL = 'luk.zhou3233@gmail.com';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = { name: 80, email: 254, idea: 5000 };

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = clean(data.name, MAX_LENGTH.name);
    const email = clean(data.email, MAX_LENGTH.email);
    const idea = clean(data.idea, MAX_LENGTH.idea);

    if (!name || !idea || !EMAIL_RE.test(email)) {
      return json({ ok: false, error: 'Rellena tu nombre, un email válido y tu idea.' });
    }

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      replyTo: email,
      name: 'Web Luk Zhou Studio',
      subject: 'Nuevo contacto desde la web: ' + name,
      body: 'Nombre: ' + name + '\nEmail: ' + email + '\n\nIdea:\n' + idea,
      htmlBody: html(name, email, idea),
    });
    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'No se pudo enviar el mensaje. Inténtalo de nuevo.' });
  }
}

/** Texto recortado y limitado; cualquier otro tipo cuenta como vacío. */
function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function html(name, email, idea) {
  return (
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0B1416;">' +
    '<h2 style="margin:0 0 4px;font-size:18px;">Nuevo contacto desde la web</h2>' +
    '<p style="margin:0 0 20px;color:#555;font-size:13px;">Alguien quiere hablar de un proyecto.</p>' +
    '<table style="width:100%;border-collapse:collapse;background:#f6f7f7;border-radius:8px;"><tr><td style="padding:14px 16px;">' +
    '<p style="margin:0 0 6px;font-size:15px;"><strong>' + escapeHtml(name) + '</strong></p>' +
    '<p style="margin:0 0 12px;font-size:13px;color:#777;">' + escapeHtml(email) + '</p>' +
    '<p style="margin:0;font-size:14px;line-height:1.6;color:#222;white-space:pre-wrap;">' + escapeHtml(idea) + '</p>' +
    '</td></tr></table>' +
    '<p style="margin-top:20px;font-size:11px;color:#999;">Responde a este email para contestarle directamente.</p>' +
    '</div>'
  );
}
