/**
 * Receives the fortytoone.ca contact form and emails it to Richard.
 *
 * It lives in the Apps Script project "Forty To One Site" (richard@fortytoone.ca),
 * as the file ContactForm.gs. Paste any change to this copy into that file too.
 *
 * All files in one Apps Script project share one doGet() and one doPost(). A second
 * web script for the site needs its own project, or a change here to tell requests apart.
 *
 * Deploy: script.google.com > New project > paste this in. Then Deploy >
 * New deployment > Web app, Execute as: Me, Who has access: Anyone. Put the
 * /exec URL in contact_form_url in _config.yml.
 *
 * After a change: Deploy > Manage deployments > edit > New version, which
 * keeps the same URL.
 */
var TO = 'richard@fortytoone.ca';
var MAX_PER_HOUR = 20;

function doPost(e) {
  var p = (e && e.parameter) || {};
  // "website" is hidden from people; only a bot fills it in. Pretend it worked.
  if (p.website) return reply(true);

  var name = oneLine(p.name).slice(0, 200);
  var email = oneLine(p.email).slice(0, 200);
  var message = String(p.message || '').trim().slice(0, 5000);
  if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply(false);

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var cache = CacheService.getScriptCache();
    var key = 'sent-' + Math.floor(Date.now() / 3600000);
    var sent = Number(cache.get(key) || 0);
    if (sent >= MAX_PER_HOUR) return reply(false);
    MailApp.sendEmail({
      to: TO,
      replyTo: email,
      subject: 'Website message from ' + name,
      body: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
    });
    cache.put(key, String(sent + 1), 3600);
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

// Opening the /exec address in a browser shows this, to confirm the script is running.
function doGet() {
  return ContentService.createTextOutput('The Forty to One contact form script is running.');
}

function oneLine(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
