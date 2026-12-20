// Sends the homepage contact form without leaving the page.
// The message goes to the Google Apps Script in _apps-script/contact-form.gs.

const form = document.getElementById('contact-form');
const statusMessage = form.querySelector('.form-status');
const sendButton = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  sendButton.disabled = true;
  statusMessage.textContent = 'Sending…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new URLSearchParams(new FormData(form)),
    });
    const result = await response.json();
    if (!result.ok) throw new Error('The script did not send the message');

    form.reset();
    statusMessage.textContent = 'Thank you. Your message has been sent.';
  } catch (error) {
    console.error(error);
    statusMessage.textContent =
      `That did not go through. Please email ${form.dataset.fallbackEmail} instead.`;
  }

  sendButton.disabled = false;
});
