const form = document.getElementById('enquiryForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const service = document.getElementById('service').value;

  if (!name || !service) return;

  message.textContent = `Thanks, ${name}! Your enquiry has been recorded. The service provider can contact you using the details you provide.`;
  message.style.color = '#4f604b';
  form.reset();
});
