document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();

  // Clear previous messages
  document.getElementById('nameError').textContent = '';
  document.getElementById('emailError').textContent = '';
  document.getElementById('messageError').textContent = '';
  document.getElementById('successMsg').textContent = '';

  let valid = true;

  // Name validation
  const name = document.getElementById('name').value.trim();
  if (!name) {
    document.getElementById('nameError').textContent = 'Name is required.';
    valid = false;
  }

  // Email validation (regex)
  const email = document.getElementById('email').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    document.getElementById('emailError').textContent = 'Email is required.';
    valid = false;
  } else if (!emailRegex.test(email)) {
    document.getElementById('emailError').textContent = 'Enter a valid email.';
    valid = false;
  }

  // Message validation
  const message = document.getElementById('message').value.trim();
  if (!message) {
    document.getElementById('messageError').textContent = 'Message is required.';
    valid = false;
  }

  // Show success if all valid
  if (valid) {
    document.getElementById('successMsg').textContent = 'Thank you! Your message was validated (form not sent).';
    document.getElementById('contactForm').reset();
  }
});
