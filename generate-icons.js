const fs = require('fs');
const { createCanvas } = require('canvas');

[192, 512].forEach(size => {
  const c = createCanvas(size, size);
  const ctx = c.getContext('2d');

  const r = size * 0.15;
  ctx.beginPath();
  ctx.moveTo(r, 0); ctx.lineTo(size - r, 0);
  ctx.quadraticCurveTo(size, 0, size, r);
  ctx.lineTo(size, size - r);
  ctx.quadraticCurveTo(size, size, size - r, size);
  ctx.lineTo(r, size);
  ctx.quadraticCurveTo(0, size, 0, size - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();
  ctx.fillStyle = '#07080d';
  ctx.fill();

  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#00f0ff');
  g.addColorStop(0.5, '#4d7cff');
  g.addColorStop(1, '#b07aff');
  ctx.fillStyle = g;

  ctx.font = `bold ${size * 0.22}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('TODO', size / 2, size * 0.38);

  ctx.font = `bold ${size * 0.32}px Arial`;
  ctx.fillText('++', size / 2, size * 0.68);

  fs.writeFileSync(`public/icon-${size}.png`, c.toBuffer('image/png'));
  console.log(`Generated icon-${size}.png`);
});
