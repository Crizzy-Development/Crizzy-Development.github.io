// Sends the contact form without leaving the page. Without JavaScript the form
// still posts, and the script's own reply is shown instead.
(function () {
  var form = document.getElementById('contact-form');
  var status = form.querySelector('.form-status');
  var button = form.querySelector('button');
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    button.disabled = true;
    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
      .then(function (response) { return response.json(); })
      .then(function (result) {
        if (!result.ok) throw new Error('not sent');
        form.reset();
        status.textContent = 'Thank you. Your message has been sent.';
      })
      .catch(function () {
        status.textContent = 'That did not go through. Please email richard@fortytoone.ca instead.';
      })
      .then(function () { button.disabled = false; });
  });
})();
