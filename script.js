const button = document.querySelector('[data-toggle-lang]');
const saved = localStorage.getItem('anna-lang') || 'en';
document.documentElement.setAttribute('data-lang', saved);
if (button) button.textContent = saved === 'en' ? 'RU' : 'EN';
if (button) {
  button.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-lang') || 'en';
    const next = current === 'en' ? 'ru' : 'en';
    document.documentElement.setAttribute('data-lang', next);
    localStorage.setItem('anna-lang', next);
    button.textContent = next === 'en' ? 'RU' : 'EN';
  });
}
