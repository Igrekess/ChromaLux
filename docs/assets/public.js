'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const player = $('#player');
  if (player && typeof player.showModal === 'function') {
    const video = player.querySelector('video');
    $('#play').addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      player.showModal();
      video.play().catch(() => {}); // Native controls are available if autoplay is blocked.
    });
    $('#close').addEventListener('click', () => player.close());
    player.addEventListener('click', event => {
      if (event.target === player) player.close();
    });
    player.addEventListener('close', () => video.pause());
  }

  for (const group of all('.cl-switch')) {
    const buttons = [...group.querySelectorAll('button')];
    for (const choice of buttons) {
      choice.addEventListener('click', () => {
        for (const button of buttons) {
          const current = button === choice;
          button.setAttribute('aria-pressed', String(current));
          document.getElementById(button.getAttribute('aria-controls')).hidden = !current;
        }
        if (choice.hasAttribute('data-pair')) renderSplit();
      });
    }
    group.hidden = false;
  }

  const mix = $('#mix');
  function renderSplit() {
    const amount = mix.valueAsNumber;
    const layers = mix.parentElement;
    layers.style.setProperty('--position', amount + '%');
    const ref = layers.querySelector('.cl-pair:not([hidden]) span');
    mix.setAttribute('aria-valuetext', ref.textContent + ' ' + amount + ' %, ChromaLux ' + (100 - amount) + ' %');
    ref.hidden = amount < 41;
    ref.nextElementSibling.hidden = amount > 60;
  }
  if (mix) {
    mix.addEventListener('input', renderSplit);
    renderSplit();
  }

  const slides = all('[data-slide]');
  if (slides.length) {
    let selected = 0;
    for (const btn of all('[data-shift]')) {
      btn.addEventListener('click', () => {
        selected = (selected + Number(btn.dataset.shift) + slides.length) % slides.length;
        slides.forEach((slide, index) => { slide.hidden = index !== selected; });
      });
    }
    $('.cl-arrows').hidden = false;
  }
})();
