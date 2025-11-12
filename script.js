// basic interactivity for SmartPage
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.querySelector('.nav');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '8px';
      nav.style.padding = '8px 0';
      nav.style.background = 'white';
      nav.style.position = 'absolute';
      nav.style.right = '16px';
      nav.style.top = '64px';
      nav.style.borderRadius = '8px';
      nav.style.boxShadow = '0 6px 18px rgba(2,6,23,0.08)';
    });
  }

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const sendBtn = document.getElementById('sendBtn');

  if (form) {
    sendBtn.addEventListener('click', () => {
      // simple fake submit
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      if (!name || !email) {
        status.style.color = 'red';
        status.textContent = 'Please enter name and email.';
        return;
      }
      status.style.color = 'green';
      status.textContent = 'Thanks! Message received (demo).';
      form.reset();
    });
  }

  console.log('SmartPage loaded');
});
