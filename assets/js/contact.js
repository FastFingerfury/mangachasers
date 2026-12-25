(function () {
  var ENDPOINT = 'https://mangachasers-contact.mangachaser.workers.dev/';
  var EMAIL = 'hello@mangachasers.com';
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  var button = form.querySelector('button');
  var copy = document.getElementById('copy-email');

  copy.addEventListener('click', function () {
    var done = function (text) {
      copy.textContent = text;
      setTimeout(function () { copy.textContent = 'Copy'; }, 2000);
    };
    if (!navigator.clipboard) return done('Copy failed');
    navigator.clipboard.writeText(EMAIL).then(function () { done('Copied'); }, function () { done('Copy failed'); });
  });

  // The form only appears when the mail service (contact-worker/) says it is ready.
  fetch(ENDPOINT).then(function (r) { if (r.ok) form.hidden = false; }).catch(function () {});

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending…';
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      form.reset();
      form.hidden = true;
      status.textContent = 'Thanks! Your message was sent.';
    }).catch(function () {
      button.disabled = false;
      status.textContent = 'Sorry, that did not send. Please try again or email ' + EMAIL + '.';
    });
  });
})();
