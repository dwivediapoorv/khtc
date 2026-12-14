// Without JavaScript the links stay visible; this only adds the mobile toggle.
const btn = document.querySelector('.menu');
const nav = document.getElementById('nav');
const set = open => {
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? 'Close' : 'Menu';
  nav.classList.toggle('closed', !open);
};
btn.hidden = false;
set(false);
btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
});
