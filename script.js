const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.textContent = opened ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.querySelectorAll('.order-link').forEach(link => {
  const product = link.dataset.product;
  link.href = `https://wa.me/6285655549075?text=${encodeURIComponent(`Halo Erglossy, saya ingin bertanya dan memesan ${product}. Mohon info harga dan ketersediaannya.`)}`;
  link.target = '_blank';
  link.rel = 'noopener';
});
document.getElementById('year').textContent = new Date().getFullYear();
