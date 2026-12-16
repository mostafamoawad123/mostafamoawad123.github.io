/* ==========================================================================
   EMAILJS SETUP - the only block you need to edit.

   Fill in these three values from your EmailJS account (emailjs.com),
   then save. Until all three are filled the form stays visibly
   "not connected" and will not pretend to send anything.

     SERVICE_ID   EmailJS -> Email Services -> your service ID
     TEMPLATE_ID  EmailJS -> Email Templates -> your template ID
     PUBLIC_KEY   EmailJS -> Account -> General -> Public Key

   In your EmailJS template, set the "To Email" to m.moawad.mostafa@gmail.com
   and use these variables in the template body:
     {{from_name}}   the visitor's name
     {{reply_to}}    the visitor's email (also set it as Reply-To)
     {{message}}     the message text

   In EmailJS -> Account -> Security, allow your site's origin
   (https://mostafamoawad123.github.io) or allow all origins.
   ========================================================================== */
var EMAILJS_CONFIG = {
  SERVICE_ID: '',
  TEMPLATE_ID: '',
  PUBLIC_KEY: ''
};
/* ==========================================================================
   Nothing below this line needs editing.
   ========================================================================== */
(function () {
  var form = document.getElementById('contactForm');
  if (!form) { return; }

  var statusEl = document.getElementById('cf-status');
  var submitBtn = document.getElementById('cf-submit');
  var nameEl = document.getElementById('cf-name');
  var emailEl = document.getElementById('cf-email');
  var msgEl = document.getElementById('cf-message');

  var MAIL = 'm.moawad.mostafa@gmail.com';
  var MAIL_ISOLATED = '\u2066' + MAIL + '\u2069'; /* keeps the address left-to-right inside Arabic text */

  var TEXT = {
    en: {
      notConnected: 'This form is not connected yet, so nothing is sent. Please email me directly at ' + MAIL_ISOLATED + '.',
      sending: 'Sending...',
      success: 'Thanks - your message was sent. I will reply to the email you gave.',
      error: 'The message could not be sent. Please email me directly at ' + MAIL_ISOLATED + '.',
      invalid: 'Please add your name, a valid email address and a message.'
    },
    ar: {
      notConnected: 'هذا النموذج غير متصل بعد، ولم يُرسل شيء. راسلني مباشرة على ' + MAIL_ISOLATED,
      sending: 'جارٍ الإرسال...',
      success: 'شكرًا، تم إرسال رسالتك، وسأرد على البريد الذي كتبته.',
      error: 'لم يتم إرسال الرسالة. راسلني مباشرة على ' + MAIL_ISOLATED,
      invalid: 'اكتب اسمك وبريدًا إلكترونيًا صحيحًا ورسالة.'
    }
  };

  function lang() {
    return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
  }
  function t(key) {
    return (TEXT[lang()] || TEXT.en)[key];
  }

  var configured = !!(EMAILJS_CONFIG.SERVICE_ID && EMAILJS_CONFIG.TEMPLATE_ID && EMAILJS_CONFIG.PUBLIC_KEY);
  var state = configured ? '' : 'notConnected';

  function show(kind, text) {
    if (!statusEl) { return; }
    statusEl.className = 'b-form-status' + (kind ? ' is-' + kind : '');
    statusEl.textContent = text || '';
  }

  function render() {
    if (state === 'notConnected') { show('warn', t('notConnected')); }
    else if (state === 'success') { show('ok', t('success')); }
    else if (state === 'error') { show('warn', t('error')); }
    else if (state === 'invalid') { show('warn', t('invalid')); }
    else if (state === 'sending') { show('', t('sending')); }
    else { show('', ''); }
  }

  document.addEventListener('mm:lang', render);
  render();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!configured) {
      state = 'notConnected';
      render();
      return;
    }

    var name = (nameEl && nameEl.value || '').trim();
    var email = (emailEl && emailEl.value || '').trim();
    var message = (msgEl && msgEl.value || '').trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

    if (!name || !emailOk || !message) {
      state = 'invalid';
      render();
      return;
    }

    state = 'sending';
    render();
    if (submitBtn) { submitBtn.disabled = true; }

    fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: EMAILJS_CONFIG.SERVICE_ID,
        template_id: EMAILJS_CONFIG.TEMPLATE_ID,
        user_id: EMAILJS_CONFIG.PUBLIC_KEY,
        template_params: {
          from_name: name,
          reply_to: email,
          message: message
        }
      })
    }).then(function (res) {
      if (!res.ok) { throw new Error('HTTP ' + res.status); }
      state = 'success';
      render();
      form.reset();
    }).catch(function () {
      state = 'error';
      render();
    }).then(function () {
      if (submitBtn) { submitBtn.disabled = false; }
    });
  });
})();
