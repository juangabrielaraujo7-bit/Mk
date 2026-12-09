const phone = '5511963253142';
const wa = text => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
const services = [
  ['troca-de-tela', 'Troca de tela', 'Tela trincada, sem imagem ou com falhas no toque? Conte para a gente.'],
  ['troca-de-bateria', 'Troca de bateria', 'Seu celular descarrega rápido? Consulte a avaliação da bateria.'],
  ['conector-de-carga', 'Conector de carga', 'Mau contato ou dificuldade para carregar? Vamos entender o problema.'],
  ['troca-de-tampa-traseira', 'Tampa traseira', 'Consulte as opções para a traseira quebrada do seu aparelho.'],
  ['reparo-em-placa', 'Celular não liga', 'Fale com a equipe sobre falhas de funcionamento do aparelho.'],
  ['outros-defeitos', 'Outros reparos', 'Áudio, câmera, botões ou outro defeito? Explique o que aconteceu.']
];
document.querySelector('#service-grid').innerHTML = services.map(([image, title, description]) => `
  <a class="service" href="${wa(`Olá! Vim pelo site da MK Eletrônicos e gostaria de consultar ${title.toLowerCase()} para o meu celular.`)}" target="_blank" rel="noopener">
    <div class="service-image">${image === 'conector-de-carga' ? `<img src="assets/conector-de-carga.png" alt="Celular azul com cabo e conector de carga" loading="lazy">` : `<span class="service-product product-${image}" role="img" aria-label="${title} de celular"></span>`}</div>
    <div class="service-copy"><h3>${title}</h3><p>${description}</p><span>Consultar no WhatsApp</span></div>
  </a>`).join('');
const serviceRail = document.querySelector('#service-grid');
serviceRail.insertAdjacentHTML('afterend', `<div class="service-controls" role="group" aria-label="Navegar pelos serviços"><button type="button" class="service-prev" aria-label="Serviços anteriores" aria-controls="service-grid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m14 6-6 6 6 6"/></svg></button><button type="button" class="service-next" aria-label="Próximos serviços" aria-controls="service-grid"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m10 6 6 6-6 6"/></svg></button></div>`);
const servicePrev = document.querySelector('.service-prev');
const serviceNext = document.querySelector('.service-next');
const updateServiceControls = () => {
  servicePrev.disabled = serviceRail.scrollLeft <= 2;
  serviceNext.disabled = serviceRail.scrollLeft >= serviceRail.scrollWidth - serviceRail.clientWidth - 2;
};
const moveServices = direction => {
  const card = serviceRail.querySelector('.service');
  const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(serviceRail).columnGap);
  serviceRail.scrollBy({left: direction * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
};
servicePrev.addEventListener('click', () => moveServices(-1));
serviceNext.addEventListener('click', () => moveServices(1));
serviceRail.addEventListener('scroll', updateServiceControls, {passive: true});
serviceRail.addEventListener('keydown', event => {
  if (event.target !== serviceRail || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  moveServices(event.key === 'ArrowRight' ? 1 : -1);
});
new ResizeObserver(updateServiceControls).observe(serviceRail);
updateServiceControls();

document.querySelector('#brand-grid').innerHTML = [
  ['iphone', 'iPhone'], ['samsung', 'Samsung'], ['motorola', 'Motorola'], ['xiaomi', 'Xiaomi'], ['outras', 'Outras marcas']
].map(([image, title]) => `
  <a class="brand" href="${wa(`Olá! Gostaria de consultar atendimento para um celular ${title}.`)}" target="_blank" rel="noopener">
    <img src="assets/marcas/${image}.png" alt="Aparelhos ${title}" loading="lazy"><h3>${title}</h3><span>Consultar modelo</span>
  </a>`).join('');
document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = wa(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
});
document.querySelector('#guided-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Olá, MK Eletrônicos! Vim pelo site e gostaria de atendimento.\nMarca: ${data.get('brand')}\nModelo: ${data.get('model').trim() || 'Não sei informar'}\nPreciso de ajuda: ${data.get('problem')}`;
  window.open(wa(message), '_blank', 'noopener');
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const closeMenu = () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menu');
};
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.querySelector('#year').textContent = new Date().getFullYear();

