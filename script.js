// Cintas con texto en movimiento
document.querySelectorAll('.cinta').forEach(c => {
  const t = `<span>${(c.dataset.texto + ' &nbsp;✦&nbsp; ').repeat(14)}</span>`;
  c.innerHTML = t + t;
});

// Botón de luz normal / ultravioleta
const cartel = document.getElementById('cartel');
const boton = document.getElementById('luz');
let uv = false;
boton.addEventListener('click', () => {
  uv = !uv;
  cartel.src = uv ? 'img/cartel-uv.png' : 'img/cartel-luz.png';
  document.getElementById('mini').src = uv ? 'img/cartel-luz.png' : 'img/cartel-uv.png';
  document.getElementById('pie').textContent = uv ? 'Luz normal' : 'Luz ultravioleta';
  cartel.closest('figure').classList.toggle('uv', uv);
  boton.textContent = uv ? '✦ Encender luz' : '✦ Apagar luz';
});

// Estrellitas y florecitas de fondo
document.querySelectorAll('section').forEach(s => {
  const total = Math.min(60, Math.round(s.offsetHeight / 25) + 12);
  for (let i = 0; i < total; i++) {
    const e = document.createElement('i');
    e.className = 'estrella';
    e.setAttribute('aria-hidden', 'true');
    e.textContent = ['✦', '✧', '✦', '✧', '·', '❀'][i % 6];
    e.style.cssText = `left:${Math.random() * 96}%;top:${Math.random() * 96}%;` +
      `font-size:${10 + Math.random() * 20}px;animation-delay:-${Math.random() * 4}s`;
    s.appendChild(e);
  }
});

// Visor de fotografías
const visor = document.getElementById('visor');
document.querySelectorAll('.galeria button').forEach(b => b.addEventListener('click', () => {
  const foto = b.querySelector('img');
  const grande = visor.querySelector('img');
  grande.src = foto.src;
  grande.alt = foto.alt;
  visor.showModal();
}));
visor.addEventListener('click', e => { if (e.target.tagName !== 'IMG') visor.close(); });

// Manual de marca: dos páginas a la vez (sin las hojas 65 y 66)
const paginas = [...Array.from({ length: 63 }, (_, i) => i + 2), 67];
let par = 0;
function pasar(paso) {
  par = (par + paso + 32) % 32;
  ['izq', 'der'].forEach((id, lado) => {
    const n = paginas[par * 2 + lado];
    const img = document.getElementById(id);
    img.src = `manual/p-${String(n).padStart(2, '0')}.jpg`;
    img.alt = `Página ${n} del manual`;
  });
  document.getElementById('numero').textContent = `${par + 1} / 32`;
}
document.getElementById('antes').addEventListener('click', () => pasar(-1));
document.getElementById('despues').addEventListener('click', () => pasar(1));

// Ampliar páginas y certificados
document.querySelectorAll('.doble img, .ampliar img').forEach(foto => foto.addEventListener('click', () => {
  const grande = document.querySelector('#visor img');
  grande.src = foto.src;
  grande.alt = foto.alt;
  document.getElementById('visor').showModal();
}));
document.querySelectorAll('.ampliar').forEach(b => b.addEventListener('keydown', e => {
  if (e.key === 'Enter') b.querySelector('img').click();
}));
