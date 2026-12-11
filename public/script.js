'use strict';

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open menu');
}
menu.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
  menu.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

const service = document.querySelector('#service');
document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => { service.value = link.dataset.service; });
});

const form = document.querySelector('#inquiry-form');
const dateInput = document.querySelector('#date');
const today = new Date();
dateInput.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
document.querySelector('#year').textContent = today.getFullYear();
const result = document.querySelector('#message-result');
const preview = document.querySelector('#message-preview');
const smsLink = document.querySelector('#open-sms');
const copyButton = document.querySelector('#copy-message');
const copyStatus = document.querySelector('#copy-status');
const phone = '+14167205812';

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const details = String(data.get('details')).trim();
  if (!name || !details) {
    const field = !name ? form.elements.name : form.elements.details;
    field.setCustomValidity('Please enter a little more information.');
    field.reportValidity();
    return;
  }
  const date = String(data.get('date'));
  const readableDate = date ? new Date(date + 'T12:00:00').toLocaleDateString('en-CA', { dateStyle: 'long' }) : 'Flexible';
  const message = 'Hi Perfectly Made Alterations! I would like to request an appointment.\n\n' +
    'Name: ' + name + '\nService: ' + data.get('service') + '\nPreferred date: ' + readableDate +
    '\nGarment details: ' + details + '\n\nPlease let me know your availability and pricing. Thank you!';
  preview.value = message;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  smsLink.href = 'sms:' + phone + (isIOS ? '&body=' : '?body=') + encodeURIComponent(message);
  copyStatus.textContent = '';
  result.hidden = false;
  result.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest'});
});

form.querySelectorAll('input, textarea, select').forEach(field => field.addEventListener('input', () => {
  field.setCustomValidity('');
  result.hidden = true;
}));

copyButton.addEventListener('click', async () => {
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(preview.value);
    copyStatus.textContent = 'Copied. Paste it into a message to 416-720-5812.';
  } catch {
    preview.focus();
    preview.select();
    copyStatus.textContent = 'Message selected. Copy it and paste into your messaging app.';
  }
});
