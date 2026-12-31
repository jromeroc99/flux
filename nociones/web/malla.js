/* Portada: difusión explícita en una malla 2D, periódica en j y con contorno fijo en i. */
document.addEventListener('DOMContentLoaded', () => {
  const lienzo = document.getElementById('malla'), ni = 26, nj = 72, r = 0.2, lado = 12;
  lienzo.width = nj * lado; lienzo.height = ni * lado;
  const ctx = lienzo.getContext('2d');
  let u = new Float64Array(ni * nj), v = new Float64Array(ni * nj), signo = 1, vivo = false, cuenta = 0;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gota = (i0, j0, s) => {
    for (let i = 1; i < ni - 1; i++) for (let dj = -4; dj <= 4; dj++) {
      const d = (i - i0) ** 2 + dj ** 2;
      if (d <= 12) u[i * nj + (j0 + dj + nj) % nj] += s;
    }
  };
  const avanza = () => {
    for (let i = 1; i < ni - 1; i++) for (let j = 0; j < nj; j++) {
      const c = i * nj + j;
      v[c] = u[c] + r * (u[c - nj] + u[c + nj] + u[i * nj + (j + 1) % nj] + u[i * nj + (j - 1 + nj) % nj] - 4 * u[c]);
    }
    [u, v] = [v, u];
  };
  const pinta = () => {
    const e = getComputedStyle(document.documentElement), col = (n) => e.getPropertyValue(n).trim();
    const cero = col('--panel'), mas = col('--s-mal'), menos = col('--s-host');
    ctx.globalAlpha = 1; ctx.fillStyle = cero; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    for (let c = 0; c < ni * nj; c++) {
      const a = Math.min(1, Math.abs(u[c]) ** 0.6);
      if (a < 0.02) continue;
      ctx.globalAlpha = a; ctx.fillStyle = u[c] > 0 ? mas : menos;
      ctx.fillRect((c % nj) * lado, Math.floor(c / nj) * lado, lado - 1, lado - 1);
    }
  };
  const tic = () => {
    if (++cuenta % 2 === 0) { avanza(); pinta(); }
    if (u.some((x) => Math.abs(x) > 0.02)) requestAnimationFrame(tic); else vivo = false;
  };
  const arranca = () => {
    if (quieto) { for (let k = 0; k < 12; k++) avanza(); pinta(); }
    else if (!vivo) { vivo = true; requestAnimationFrame(tic); }
  };
  lienzo.onclick = (e) => {
    const b = lienzo.getBoundingClientRect();
    gota(Math.floor((e.clientY - b.top) / b.height * ni), Math.floor((e.clientX - b.left) / b.width * nj), signo);
    signo = -signo; arranca();
  };
  document.getElementById('soltar').onclick = () => { gota(13, (17 + 23 * cuenta) % nj, signo); signo = -signo; arranca(); };
  /* Dos filas alternas de signo opuesto, como la estela de un cilindro */
  for (let k = 0; k < 6; k++) gota(k % 2 ? 17 : 8, 2 + k * 12, k % 2 ? 1 : -1);
  pinta(); arranca();
});
