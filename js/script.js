'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const progress = document.getElementById('readingProgress');
  const backTop = document.getElementById('backTop');
  const heartLayer = document.getElementById('heartLayer');

  function updateScrollUI() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${Math.min(100, percent)}%`;
    backTop.classList.toggle('visible', window.scrollY > 450);
  }
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('.trait-card').forEach((card) => {
    card.addEventListener('click', () => {
      const isOpen = card.classList.toggle('open');
      card.setAttribute('aria-expanded', String(isOpen));
      const hint = card.querySelector('.trait-hint');
      hint.childNodes[0].textContent = isOpen ? 'Toca para cerrar ' : 'Toca para descubrir ';
    });
  });

  const envelope = document.getElementById('envelope');
  const paper = document.getElementById('letterPaper');
  const instruction = document.getElementById('envelopeInstruction');
  envelope.addEventListener('click', () => {
    const isOpen = envelope.classList.toggle('open');
    envelope.setAttribute('aria-expanded', String(isOpen));
    paper.classList.toggle('show', isOpen);
    paper.setAttribute('aria-hidden', String(!isOpen));
    instruction.textContent = isOpen ? 'Tu pequeño regalo, con cariño ♡' : 'Toca el sobre para abrirlo';
    if (isOpen) {
      window.setTimeout(() => paper.scrollIntoView({ behavior: 'smooth', block: 'center' }), 250);
      createHearts(7);
    }
  });

  const messages = [
    'Tu voz tiene ese no sé qué que hace que quiera escucharla un ratito más.',
    'Eres más especial de lo que probablemente imaginas.',
    'Qué bonito es encontrar a alguien con quien se siente tan bien hablar.',
    'Ojalá hoy tengas muchos motivos para sonreír.',
    'Todavía hay mucho de ti que quiero conocer. Y eso me hace ilusión.',
    'Por si hoy nadie te lo ha recordado: eres una mujer maravillosa.',
    'Tienes una manera muy tuya de hacer que un momento sencillo se sienta bonito.',
    'Espero que hoy te trates con la misma ternura que mereces recibir.'
  ];
  const surpriseButton = document.getElementById('surpriseButton');
  const surpriseMessage = document.getElementById('surpriseMessage');
  let previousMessage = -1;
  surpriseButton.addEventListener('click', () => {
    let index = Math.floor(Math.random() * messages.length);
    if (messages.length > 1 && index === previousMessage) index = (index + 1) % messages.length;
    previousMessage = index;
    surpriseMessage.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 450, easing: 'ease-out' });
    surpriseMessage.textContent = messages[index];
    createHearts(5);
  });

  function createHearts(amount) {
    for (let i = 0; i < amount; i += 1) {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = Math.random() > 0.5 ? '♡' : '♥';
      heart.style.left = `${8 + Math.random() * 84}%`;
      heart.style.fontSize = `${14 + Math.random() * 18}px`;
      heart.style.animationDelay = `${Math.random() * 0.7}s`;
      heartLayer.appendChild(heart);
      window.setTimeout(() => heart.remove(), 4300);
    }
  }

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('visible'));
  }
});
