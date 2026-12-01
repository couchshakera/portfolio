document.addEventListener('DOMContentLoaded', () => {
  // Highlight the nav link that matches the current page
  const clean = path => path.replace(/index\.html$/, '');
  const here = clean(window.location.pathname);
  document.querySelectorAll('nav a').forEach(link => {
    const target = clean(new URL(link.getAttribute('href'), window.location.href).pathname);
    if (target === here) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Fade the cards up into view as the user scrolls to them
  const cards = document.querySelectorAll('.work-card');
  if ('IntersectionObserver' in window && cards.length) {
    cards.forEach(card => card.classList.add('pre-animate'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    cards.forEach(card => observer.observe(card));
  }

  // Contact page: copy email and phone to the clipboard
  document.querySelectorAll('button[data-copy]').forEach(button => {
    button.addEventListener('click', () => {
      const showResult = text => {
        button.textContent = text;
        setTimeout(() => { button.textContent = 'Copy'; }, 1500);
      };
      try {
        navigator.clipboard.writeText(button.dataset.copy)
          .then(() => showResult('Copied'), () => showResult('Failed'));
      } catch (e) {
        showResult('Failed');
      }
    });
  });
});