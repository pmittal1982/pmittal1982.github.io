// Sends the contact form to hello@cortextek.ai through FormSubmit.
// To switch form service, change the form's action in company.html and ENDPOINT here.
const ENDPOINT = 'https://formsubmit.co/ajax/hello@cortextek.ai';
const INBOX = 'hello@cortextek.ai';

const form = document.getElementById('brief');
const button = form.querySelector('button');
const status = document.getElementById('status');
const label = button.textContent;

const show = (kind, ...content) => {
  status.className = `status ${kind}`;
  status.replaceChildren(...content);
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (button.disabled) return;

  const data = Object.fromEntries(new FormData(form));
  if (data._honey) return; // filled in by bots only
  delete data._next;
  data._replyto = data.email;
  data._subject = `Website enquiry from ${data.company}`;

  button.disabled = true;
  button.textContent = 'Sending…';
  show('');

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(20000),
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true') throw new Error(result.message || response.status);
    form.reset();
    show('good', 'Thank you. Your brief has been sent and we will be in touch.');
  } catch (error) {
    console.error('Contact form:', error);
    // Nothing the visitor typed is lost: offer the same message as an email.
    const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company}\nPhone: ${data.phone}\n\n${data.message}`;
    const link = document.createElement('a');
    link.href = `mailto:${INBOX}?subject=${encodeURIComponent(data._subject)}&body=${encodeURIComponent(body)}`;
    link.textContent = `email it to ${INBOX}`;
    show('bad', 'Your brief was not sent. Please try again, or ', link, '.');
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
});
