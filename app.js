const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.classList.toggle('active', open); toggle.setAttribute('aria-expanded', open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); toggle.classList.remove('active'); toggle.setAttribute('aria-expanded', 'false'); }));

const form = document.querySelector('#help-form');
const other = document.querySelector('#other-person');
const forWhom = form.querySelectorAll('[name="helpFor"]');
forWhom.forEach(input => input.addEventListener('change', () => {
  const isOther = form.elements.helpFor.value === 'someone-else';
  other.hidden = !isOther;
  ['personName', 'relationship'].forEach(name => form.elements[name].required = isOther);
}));
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const status = form.querySelector('.form-status');
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const submit = form.querySelector('[type="submit"]');
  const data = Object.fromEntries(new FormData(form).entries());
  submit.disabled = true; submit.textContent = 'Sending…'; status.className = 'form-status'; status.textContent = '';
  try {
    const response = await fetch('/api/help-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Unable to send request.');
    form.reset(); other.hidden = true;
    status.className = 'form-status success'; status.textContent = 'Thank you. Your support request has been sent and the mission team will respond using your preferred contact method.';
  } catch (error) { status.className = 'form-status error'; status.textContent = error.message; }
  finally { submit.disabled = false; submit.innerHTML = 'Send support request <span>→</span>'; }
});
