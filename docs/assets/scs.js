'use strict';
// Educational browser models, deliberately separate from the ChromaLux SCS engine.
(() => {
  const root = document.querySelector('#simplex-lab');
  if (!root) return;
  const en = document.documentElement.lang === 'en';
  const t = (fr, eng) => en ? eng : fr;
  const $ = id => document.getElementById(id);
  const fmt = (x, digits = 2) => x.toLocaleString(en ? 'en' : 'fr', {minimumFractionDigits:digits, maximumFractionDigits:digits});
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const weights = [.2126, .7152, .0722];
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const encode = x => Math.round(255 * (x <= .0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - .055));
  const decode = x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;

  // Photo exercise: changing chroma around a neutral with equal Rec.709 Y.
  // All controls are reductions, so the result stays within the sRGB cube.
  const photo = $('photo-result');
  const image = new Image();
  image.onload = () => {
    photo.width = Math.min(560, image.naturalWidth);
    photo.height = Math.round(photo.width * image.naturalHeight / image.naturalWidth);
    const ctx = photo.getContext('2d');
    ctx.drawImage(image, 0, 0, photo.width, photo.height);
    const pixels = ctx.getImageData(0, 0, photo.width, photo.height);
    const linear = new Float32Array(pixels.data.length);
    const table = Array.from({length:256}, (_, i) => decode(i / 255));
    for (let i = 0; i < pixels.data.length; i += 4) {
      for (let c = 0; c < 3; c++) linear[i + c] = table[pixels.data[i + c]];
      linear[i + 3] = dot([linear[i], linear[i + 1], linear[i + 2]], weights);
    }
    const paint = () => {
      const light = Number($('photo-light').value) / 100;
      const sat = Number($('photo-sat').value) / 100;
      for (let i = 0; i < pixels.data.length; i += 4) {
        const y = linear[i + 3];
        for (let c = 0; c < 3; c++) pixels.data[i + c] = encode(light * (y + sat * (linear[i + c] - y)));
      }
      ctx.putImageData(pixels, 0, 0);
      $('photo-light-value').value = `× ${fmt(light)}`;
      $('photo-sat-value').value = `${Math.round(sat * 100)} %`;
      $('photo-light').setAttribute('aria-valuetext', `× ${fmt(light)}`);
      photo.dataset.light = light;
      photo.dataset.saturation = sat;
    };
    for (const id of ['photo-light', 'photo-sat', 'photo-reset']) $(id).disabled = false;
    for (const id of ['photo-light', 'photo-sat']) $(id).addEventListener('input', paint);
    $('photo-reset').addEventListener('click', () => {
      $('photo-light').value = '100'; $('photo-sat').value = '100'; paint();
    });
    $('photo-status').textContent = t('Exercice en RVB linéaire sur une photographie déjà développée. La saturation change à luminance constante ; le curseur de lumière multiplie cette luminance. Ceci n’est pas un rendu du moteur SCS.', 'A linear RGB exercise on an already developed photograph. Saturation changes at constant luminance; the light slider scales that luminance. This is not a rendering from the SCS engine.');
    paint();
  };
  image.onerror = () => {
    $('photo-status').textContent = t('La photographie n’a pas pu être chargée. Rechargez la page pour essayer cet exercice.', 'The photograph could not be loaded. Reload the page to try this exercise.');
  };
  const source = document.querySelector('.photo-pair img');
  image.src = source.currentSrc || source.src;

  // Positive octant of a unit sphere, orthographically projected about its centre.
  // Squared components give nonnegative shares summing to 1. This is a teaching
  // geometry, NOT the actual adapted-response transforms or metric of SCS.
  const n = [1, 1, 1].map(x => x / Math.sqrt(3));
  const ex = [0, -1 / Math.sqrt(2), 1 / Math.sqrt(2)];
  const ey = [-Math.sqrt(2 / 3), 1 / Math.sqrt(6), 1 / Math.sqrt(6)];
  const scale = 200, cx = 210, cy = 200;
  const map = $('simplex-map');
  const ctx = map.getContext('2d');
  const hue = $('map-hue'), sat = $('map-sat'), light = $('map-light');
  const direction = deg => {
    const a = deg * Math.PI / 180;
    return n.map((_, i) => Math.sin(a) * ex[i] - Math.cos(a) * ey[i]);
  };
  const boundary = u => Math.min(...u.map((v, i) => v < -1e-10 ? Math.atan2(n[i], -v) : Math.PI));
  const point = (deg, fraction) => {
    const u = direction(deg), theta = boundary(u) * fraction;
    const q = n.map((v, i) => Math.cos(theta) * v + Math.sin(theta) * u[i]);
    return {shares:q.map(v => v * v), x:cx + scale * dot(q, ex), y:cy + scale * dot(q, ey)};
  };
  // Neutralward compression at fixed Y to fit the sRGB cube, for illustration.
  const renderColour = (shares, y) => {
    const raw = shares.map(v => v * y / dot(shares, weights));
    let k = 1;
    for (const v of raw) {
      if (v > 1) k = Math.min(k, (1 - y) / (v - y));
      if (v < 0) k = Math.min(k, -y / (v - y));
    }
    return {rgb:raw.map(v => clamp(y + k * (v - y), 0, 1)), compressed:k < 1 - 1e-8};
  };
  const cache = new Float32Array(map.width * map.height * 3).fill(-1);
  for (let y = 0; y < map.height; y++) for (let x = 0; x < map.width; x++) {
    const px = (x - cx) / scale, py = (y - cy) / scale, r2 = px * px + py * py;
    if (r2 > 1) continue;
    const q = n.map((v, i) => Math.sqrt(1 - r2) * v + px * ex[i] + py * ey[i]);
    if (Math.min(...q) < 0) continue;
    const idx = (y * map.width + x) * 3;
    q.forEach((v, i) => {cache[idx + i] = v * v;});
  }
  const base = document.createElement('canvas'); base.width = map.width; base.height = map.height;
  const baseCtx = base.getContext('2d');
  let lastY;
  const drawBase = y => {
    if (lastY === y) return;
    lastY = y;
    const pixels = baseCtx.createImageData(map.width, map.height);
    for (let i = 0; i < cache.length; i += 3) {
      if (cache[i] < 0) continue;
      const {rgb} = renderColour([cache[i], cache[i + 1], cache[i + 2]], y);
      const j = i / 3 * 4;
      rgb.forEach((v, k) => {pixels.data[j + k] = encode(v);});
      pixels.data[j + 3] = 255;
    }
    baseCtx.putImageData(pixels, 0, 0);
    for (const fraction of [.25, .5, .75, 1]) {
      baseCtx.beginPath();
      for (let deg = 0; deg <= 360; deg += 2) {
        const p = point(deg, fraction);
        if (deg === 0) baseCtx.moveTo(p.x, p.y); else baseCtx.lineTo(p.x, p.y);
      }
      baseCtx.closePath(); baseCtx.lineWidth = fraction === 1 ? 1.5 : 1;
      baseCtx.strokeStyle = fraction === 1 ? '#26332b88' : '#ffffff55'; baseCtx.stroke();
    }
  };
  const observations = {
    neutral:t('Au centre, les trois parts sont égales : un gris. Augmentez Y pour obtenir un gris plus clair.', 'At the centre, the three shares are equal: a grey. Increase Y for a lighter grey.'),
    muted:t('Un orange discret : le point reste près du centre, avec une luminance de 0,20.', 'A muted orange: the point stays near the centre, with a luminance of 0.20.'),
    vivid:t('Même direction, même Y. Le point s’éloigne du centre : la couleur devient plus présente.', 'Same direction, same Y. The point moves away from the centre: colour becomes more vivid.'),
    light:t('Même position que « Plus de couleur », mêmes parts. Seul Y passe de 0,20 à 0,35 : davantage de lumière.', 'Same position as “More colour”, same shares. Only Y changes from 0.20 to 0.35: more light.')
  };
  const presets = {neutral:[325, 0, 20], muted:[325, 45, 20], vivid:[325, 75, 20], light:[325, 75, 35]};
  const update = (preset = '') => {
    const h = Number(hue.value), s = Number(sat.value), y = Number(light.value) / 100;
    const p = point(h, s / 100), {rgb, compressed} = renderColour(p.shares, y);
    drawBase(y); ctx.clearRect(0, 0, map.width, map.height); ctx.drawImage(base, 0, 0);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y);
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 3, 0, 2 * Math.PI); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, 2 * Math.PI);
    ctx.strokeStyle = '#17221c'; ctx.lineWidth = 5; ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    $('selected-colour').style.backgroundColor = `rgb(${rgb.map(encode).join(',')})`;
    $('map-hue-value').value = s === 0 ? t('Neutre', 'Neutral') : `${h}°`;
    $('map-sat-value').value = `${s} %`;
    $('map-light-value').value = fmt(y);
    light.setAttribute('aria-valuetext', `Y ${fmt(y)}`);
    hue.setAttribute('aria-valuetext', s === 0 ? t('Neutre, la direction n’a pas d’effet', 'Neutral, direction has no effect') : `${h}°`);
    // Display balanced thousandths so even the rounded readout always sums to 1.
    const rounded = p.shares.map(v => Math.floor(v * 1000));
    const order = [0, 1, 2].sort((a, b) => (p.shares[b] * 1000 - rounded[b]) - (p.shares[a] * 1000 - rounded[a]));
    const missing = 1000 - rounded.reduce((a, b) => a + b, 0);
    for (let i = 0; i < missing; i++) rounded[order[i % 3]]++;
    ['r', 'g', 'b'].forEach((key, i) => {$(`share-${key}`).value = fmt(rounded[i] / 1000, 3);});
    root.dataset.shares = JSON.stringify(p.shares); root.dataset.y = y;
    root.dataset.rgb = JSON.stringify(rgb); root.dataset.compressed = compressed;
    $('map-gamut').textContent = compressed
      ? t('Limite sRGB atteinte : l’échantillon affiché est désaturé pour conserver Y. Le point et les parts montrent toujours la couleur demandée.', 'sRGB limit reached: the displayed swatch is desaturated to preserve Y. The point and shares still show the requested colour.')
      : t('Cette couleur tient dans le sRGB à cette luminance : aucune réduction de saturation pour l’affichage.', 'This colour fits within sRGB at this luminance: no saturation reduction is needed for display.');
    $('map-gamut').classList.toggle('limited', compressed);
    $('map-observation').textContent = observations[preset] || t('Votre exploration : observez le point, les parts et Y. Un curseur change une question à la fois dans ce modèle.', 'Your exploration: watch the point, the shares and Y. Each slider changes one question at a time in this model.');
    for (const button of document.querySelectorAll('[data-map-preset]')) button.setAttribute('aria-pressed', String(button.dataset.mapPreset === preset));
  };
  for (const input of [hue, sat, light]) {input.disabled = false; input.addEventListener('input', () => update());}
  for (const button of document.querySelectorAll('[data-map-preset]')) {
    button.disabled = false;
    button.addEventListener('click', () => {
      const preset = button.dataset.mapPreset;
      [hue.value, sat.value, light.value] = presets[preset].map(String); update(preset);
    });
  }
  const select = e => {
    const rect = map.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * map.width - cx;
    const y = (e.clientY - rect.top) / rect.height * map.height - cy;
    const deg = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
    const theta = Math.asin(clamp(Math.hypot(x, y) / scale, 0, 1));
    hue.value = String(Math.round(deg) % 360);
    sat.value = String(Math.round(clamp(theta / boundary(direction(Number(hue.value))), 0, 1) * 100));
    update();
  };
  // Mouse drag is optional; touch scrolling stays native. All controls work by keyboard.
  map.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    map.setPointerCapture(e.pointerId); select(e); e.preventDefault();
  });
  map.addEventListener('pointermove', e => {if (map.hasPointerCapture(e.pointerId)) select(e);});
  map.addEventListener('pointerup', e => {if (map.hasPointerCapture(e.pointerId)) map.releasePointerCapture(e.pointerId);});
  update('muted');
})();
