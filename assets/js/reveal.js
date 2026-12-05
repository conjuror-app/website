const revealItems = document.querySelectorAll('.reveal');

const showReveal = (item) => {
  const delay = Number(item.getAttribute('data-delay') || 0) * 90;
  window.setTimeout(() => {
    item.classList.add('is-visible');
  }, delay);
};

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        showReveal(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => showReveal(item));
}
