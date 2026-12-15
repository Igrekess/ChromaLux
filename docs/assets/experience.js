'use strict';
// These controls select engine exports; no image processing takes place here.
const experience = document.querySelector('.experience');
if (experience) {
  const choices = [...experience.querySelectorAll('[data-example]')];
  const panels = [...experience.querySelectorAll('.example-panel')];
  function selectExample(button) {
    for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
    for (const panel of panels) panel.hidden = panel.id !== button.getAttribute('aria-controls');
  }
  for (const button of choices) button.addEventListener('click', () => selectExample(button));
  selectExample(choices[0]);
  experience.querySelector('.example-nav').hidden = false;
}
for (const demo of document.querySelectorAll('.render-demo')) {
    const buttons = [...demo.querySelectorAll('[data-render]')];
    const frames = [...demo.querySelectorAll('[data-frame]')];
    const select = value => {
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.render === value));
      for (const frame of frames) frame.hidden = frame.dataset.frame !== value;
    };
    for (const button of buttons) button.addEventListener('click', () => select(button.dataset.render));
    select(demo.dataset.default);
    demo.querySelector('.render-controls').hidden = false;
  }
