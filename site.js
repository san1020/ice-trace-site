(() => {
  'use strict';
  const lakes = {
    saimaa: { name: 'Lake Saimaa', country: 'Finland', description: 'A starting place in Finland’s lake district. Choose the precise point that matters to you in the app.', coordinate: '61.3000° N, 28.1500° E' },
    vanern: { name: 'Lake Vänern', country: 'Sweden', description: 'Explore a point on Sweden’s largest lake. Nearby observations describe their own locations, not the whole lake.', coordinate: '58.9000° N, 13.3000° E' },
    constance: { name: 'Lake Constance', country: 'Germany, Switzerland and Austria', description: 'One lake across three countries. Local restrictions and conditions still need to be checked independently.', coordinate: '47.6200° N, 9.3700° E' }
  };
  document.querySelectorAll('[data-lake]').forEach(button => {
    button.addEventListener('click', () => {
      const lake = lakes[button.dataset.lake];
      if (!lake) return;
      document.querySelectorAll('[data-lake]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      for (const [id, value] of Object.entries({ 'lake-name': lake.name, 'lake-country': lake.country, 'lake-description': lake.description, 'lake-coordinate': lake.coordinate })) {
        document.getElementById(id).textContent = value;
      }
    });
  });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('[data-reveal]').forEach(item => observer.observe(item));
  }
})();
