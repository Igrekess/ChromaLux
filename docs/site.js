'use strict';

const el = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));

function switchPanels(buttonKey, panelKey) {
  const buttons = all('[' + buttonKey + ']');
  const panels = all('[' + panelKey + ']');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      for (const panel of panels) panel.hidden = panel.getAttribute(panelKey) !== button.getAttribute(buttonKey);
    });
  }
}
switchPanels('data-mode', 'data-panel');
switchPanels('data-case', 'data-result');

const area = el('#area');
if (area) {
  const render = () => {
    el('.demo').style.setProperty('--area', Math.sqrt(area.valueAsNumber / 100));
    const text = area.value + (document.documentElement.lang === 'fr' ? ' %' : '%');
    el('#percent').value = text;
    area.setAttribute('aria-valuetext', text);
  };
  render();
  area.addEventListener('input', render);
}

const mix = el('#mix');
if (mix) {
  const render = () => {
    el('.layers').style.setProperty('--split', mix.value + '%');
    mix.setAttribute('aria-valuetext', mix.value + '%');
    el('.left').hidden = mix.valueAsNumber < 35;
    el('.right').hidden = mix.valueAsNumber > 65;
  };
  render();
  mix.addEventListener('input', render);
}

const slides = all('[data-slide]');
let selected = 0;
for (const btn of all('[data-shift]')) {
  btn.addEventListener('click', () => {
    selected = (selected + Number(btn.dataset.shift) + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== selected; });
  });
}
const player = el('#player');
if (player) {
  const film = player.querySelector('video');
  el('#play').addEventListener('click', () => {
    player.showModal();
    film.play().catch(() => {});
  });
  el('#close').addEventListener('click', () => player.close());
  player.addEventListener('click', event => { if (event.target === player) player.close(); });
  player.addEventListener('close', () => film.pause());
}
