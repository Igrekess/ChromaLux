'use strict';
const en = document.documentElement.lang === 'en';
const menu = document.querySelector('.menu-button');
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  document.querySelector('#navlinks').classList.toggle('open', open);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    document.querySelector('#navlinks').classList.remove('open');
    menu.focus();
  }
});
const split = document.querySelector('#split');
if (split) {
  const view = document.querySelector('.compare-image');
  const sourceDir = new URL('.', document.currentScript.src);
  const zone = document.querySelector('#zone');
  const paint = () => view.style.setProperty('--split', `${split.value}%`);
  split.addEventListener('input', paint);
  // Both sides are ChromaLux exports of the same area: unsharpened (left) and factory sharpening (right).
  const update = () => {
    const area = zone.options[zone.selectedIndex].text;
    for (const [id, suffix, label] of [['#image-a', 'cls0', '#label-a'], ['#image-b', 'cls', '#label-b']]) {
      const image = document.querySelector(id);
      image.src = new URL(`${zone.value}_${suffix}.jpg`, sourceDir).href;
      image.alt = `ChromaLux · ${area} · ${document.querySelector(label).textContent}`;
    }
  };
  zone.addEventListener('change', update);
  const position = e => {
    const rect = view.getBoundingClientRect();
    split.value = String(Math.max(0, Math.min(100, (e.clientX - rect.left) / rect.width * 100)));
    paint();
  };
  // Mouse drag; touch users retain normal page scrolling and can use the range control.
  view.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    view.setPointerCapture(e.pointerId); position(e); e.preventDefault();
  });
  view.addEventListener('pointermove', e => { if (view.hasPointerCapture(e.pointerId)) position(e); });
  view.addEventListener('pointerup', e => { if (view.hasPointerCapture(e.pointerId)) view.releasePointerCapture(e.pointerId); });
  update();
}


// Leave the full-resolution links usable without JavaScript.
const screenLinks = document.querySelectorAll('a[data-zoom]');
if (screenLinks.length && typeof HTMLDialogElement !== 'undefined') {
  const dialog = document.createElement('dialog');
  dialog.className = 'screen-dialog';
  dialog.setAttribute('aria-labelledby', 'screen-title');
  dialog.innerHTML = '<header><p id="screen-title"></p><button type="button"></button><button type="button" autofocus></button></header><section tabindex="0"><img alt=""></section>';
  const [zoom, close] = dialog.querySelectorAll('button');
  const caption = dialog.querySelector('p');
  const photo = dialog.querySelector('img');
  const viewport = dialog.querySelector('section');
  close.textContent = en ? 'Close' : 'Fermer';
  const display = actual => {
    photo.classList.toggle('native-size', actual);
    zoom.textContent = actual ? (en ? 'Fit to screen' : 'Adapter à l’écran') : '100 %';
    viewport.scrollTo(0, 0);
  };
  const toggle = () => display(!photo.classList.contains('native-size'));
  zoom.addEventListener('click', toggle);
  photo.addEventListener('click', toggle);
  close.addEventListener('click', () => dialog.close());
  // A queued close event can arrive after the next photo has opened.
  dialog.addEventListener('close', () => {
    if (!dialog.open) dialog.remove();
  });
  for (const link of screenLinks) link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    caption.textContent = link.querySelector('img')?.alt || link.textContent;
    photo.alt = caption.textContent;
    photo.src = link.href;
    if (!dialog.isConnected) document.body.append(dialog);
    if (!dialog.open) dialog.showModal();
    display(false);
  });
}
