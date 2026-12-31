/* Motor de animación. Cada fotograma es función del tiempo: el mismo t da siempre
   la misma imagen, así que pausar, retroceder y saltar de paso son el mismo cálculo. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const TRANSICION = 0.9;
  const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2; };
  const lerp = (a, b, p) => a + (b - a) * p;
  const nodo = (tag, attrs, padre) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    padre.append(n);
    return n;
  };
  const mezcla = (pre, a, b, p) => p <= 0 ? `var(--${pre}-${a})` : p >= 1 ? `var(--${pre}-${b})`
    : `color-mix(in srgb, var(--${pre}-${b}) ${(p * 100).toFixed(1)}%, var(--${pre}-${a}))`;

  class Escena {
    constructor(alto = 270) {
      this.alto = alto; this.items = {}; this.base = {}; this.pasos = [];
      this.svg = document.createElementNS(NS, 'svg');
      this.svg.setAttribute('viewBox', `0 0 480 ${alto}`);
      this.svg.setAttribute('aria-hidden', 'true');
    }
    alta(id, item, est) {
      this.items[id] = item;
      this.base[id] = { dx: 0, dy: 0, op: 1, p: 1, color: 'neutro', txt: '', ...est };
      return this;
    }
    caja(id, x, y, w, h, txt = '', o = {}) {
      const g = nodo('g', {}, this.svg);
      const r = nodo('rect', { x, y, width: w, height: h, rx: 3, 'stroke-width': o.borde ?? 1.5 }, g);
      if (o.guion) r.setAttribute('stroke-dasharray', '5 4');
      const arriba = o.titulo;
      const t = nodo('text', { x: arriba ? x + 8 : x + w / 2, y: arriba ? y + 20 : y + h / 2 + (o.tam ?? 16) * 0.35,
        'text-anchor': arriba ? 'start' : 'middle', 'font-size': o.tam ?? 16, fill: 'var(--tinta)' }, g);
      return this.alta(id, { g, r, t }, { txt, color: o.color ?? 'neutro', op: o.op ?? 1 });
    }
    texto(id, x, y, txt, o = {}) {
      const g = nodo('g', {}, this.svg);
      const t = nodo('text', { x, y, 'text-anchor': o.ancla ?? 'start', 'font-size': o.tam ?? 16, 'font-weight': o.peso ?? 400 }, g);
      return this.alta(id, { g, t, tinta: !o.color }, { txt, color: o.color ?? 'neutro', op: o.op ?? 1 });
    }
    flecha(id, x1, y1, x2, y2, o = {}) {
      const g = nodo('g', {}, this.svg);
      const l = nodo('line', { x1, y1, x2, y2, 'stroke-width': 2 }, g);
      const a = Math.atan2(y2 - y1, x2 - x1), q = (s) => `${x2 - 9 * Math.cos(a + s)},${y2 - 9 * Math.sin(a + s)}`;
      const c = nodo('polygon', { points: `${x2},${y2} ${q(0.45)} ${q(-0.45)}` }, g);
      return this.alta(id, { g, l, c, x1, y1, x2, y2 }, { color: o.color ?? 'neutro', op: o.op ?? 1, p: o.p ?? 0 });
    }
    fila(pre, x, y, n, w, h, f, o = {}) {
      for (let i = 0; i < n; i++) this.caja(pre + i, x + i * w, y, w - 3, h, String(f(i)), o);
      return this;
    }
    /* cambios: { id: { dx, dy, op, p, color, txt, d } }; d = retraso en segundos */
    paso(texto, cambios = {}) {
      const retraso = Math.max(0, ...Object.values(cambios).map((c) => c.d ?? 0));
      const mover = this.pasos.length ? retraso + TRANSICION : 0;
      this.pasos.push({ texto, cambios, mover, dur: mover + 1.2 + 0.32 * texto.split(/\s+/).length });
      return this;
    }
    listo() {
      let est = this.base, t = 0;
      for (const p of this.pasos) {
        const sig = { ...est };
        for (const id in p.cambios) {
          if (!est[id]) throw new Error(`Escena: no existe «${id}»`);
          sig[id] = { ...est[id], ...p.cambios[id] };
        }
        p.antes = est; p.despues = sig; p.t0 = t; t += p.dur; est = sig;
      }
      this.pasos[0].antes = this.pasos[0].despues;
      this.total = t;
      return this;
    }
    indice(t) {
      let k = 0;
      while (k < this.pasos.length - 1 && t >= this.pasos[k + 1].t0) k++;
      return k;
    }
    pintar(t) {
      const paso = this.pasos[this.indice(t)];
      for (const id in this.items) {
        const it = this.items[id], a = paso.antes[id], b = paso.despues[id];
        const p = a === b ? 1 : ease((t - paso.t0 - (paso.cambios[id]?.d ?? 0)) / TRANSICION);
        it.g.setAttribute('transform', `translate(${lerp(a.dx, b.dx, p)} ${lerp(a.dy, b.dy, p)})`);
        const op = lerp(a.op, b.op, p);
        it.g.setAttribute('opacity', op);
        it.g.style.display = op < 0.005 ? 'none' : '';
        if (it.t) it.t.textContent = (p < 0.5 ? a : b).txt;
        if (it.r) { it.r.style.fill = mezcla('t', a.color, b.color, p); it.r.style.stroke = mezcla('s', a.color, b.color, p); }
        else if (it.l) {
          const q = lerp(a.p, b.p, p), col = mezcla('s', a.color, b.color, p);
          it.l.setAttribute('x2', lerp(it.x1, it.x2, q * 0.97)); it.l.setAttribute('y2', lerp(it.y1, it.y2, q * 0.97));
          it.l.style.stroke = col; it.c.style.fill = col;
          it.l.style.display = q < 0.01 ? 'none' : ''; it.c.style.display = q > 0.97 ? '' : 'none';
        } else it.t.style.fill = it.tinta && b.color === 'neutro' && (a.color === 'neutro' || p >= 1) ? 'var(--tinta)' : mezcla('s', a.color, b.color, p);
      }
    }
  }

  function montar(fig, esc) {
    esc.listo();
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pie = document.createElement('figcaption');
    pie.setAttribute('aria-live', 'polite');
    const mandos = document.createElement('div');
    mandos.className = 'mandos';
    const boton = (txt, cls) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.className = cls; mandos.append(b); return b; };
    const ant = boton('Anterior', 'ant'), play = boton('Reproducir', 'play'), sig = boton('Siguiente', 'sig');
    const cuenta = document.createElement('span');
    cuenta.className = 'cuenta';
    mandos.append(cuenta);
    fig.replaceChildren(esc.svg, pie, mandos);

    let t = 0, limite = esc.total, activo = false, previo = 0, manual = quieto, visible = false, kPie = -1;
    const acabado = () => { const u = esc.pasos[esc.pasos.length - 1]; return t >= u.t0 + u.mover; };
    const pintar = () => {
      const k = esc.indice(t);
      esc.pintar(t);
      if (k !== kPie) { pie.textContent = esc.pasos[k].texto; kPie = k; }
      cuenta.textContent = `Paso ${k + 1} de ${esc.pasos.length}`;
      ant.disabled = k === 0; sig.disabled = k === esc.pasos.length - 1;
      play.textContent = activo && limite === esc.total ? 'Pausar' : acabado() ? 'Ver de nuevo' : 'Reproducir';
    };
    const tic = (ahora) => {
      if (!activo) return;
      t = Math.min(limite, t + Math.min(0.1, (ahora - previo) / 1000)); previo = ahora;
      if (t >= limite) activo = false;
      pintar();
      if (activo) requestAnimationFrame(tic);
    };
    const correr = (hasta) => {
      limite = hasta;
      if (!activo) { activo = true; previo = performance.now(); requestAnimationFrame(tic); }
      pintar();
    };
    const irA = (k, animar) => {
      manual = true; activo = false;
      const p = esc.pasos[k];
      t = p.t0 + (animar && !quieto ? 0 : p.mover);
      if (animar && !quieto) setTimeout(() => correr(p.t0 + p.mover)); else pintar();
    };
    ant.onclick = () => irA(Math.max(0, esc.indice(t) - 1), false);
    sig.onclick = () => irA(Math.min(esc.pasos.length - 1, esc.indice(t) + 1), true);
    play.onclick = () => {
      manual = true;
      if (activo && limite === esc.total) { activo = false; pintar(); return; }
      if (acabado()) t = 0;
      correr(esc.total);
    };
    const revisar = () => {
      const puede = visible && !document.hidden;
      if (!puede) { if (activo) { activo = false; pintar(); } } else if (!manual && t < esc.total) correr(esc.total);
    };
    new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; revisar(); }, { threshold: 0.35 }).observe(fig);
    document.addEventListener('visibilitychange', revisar);
    pintar();
  }

  window.Escena = Escena;
  document.addEventListener('DOMContentLoaded', () => {
    const fig = document.querySelector('[data-escena]');
    if (fig) montar(fig, window.ESCENAS[fig.dataset.escena]());

    /* Progreso de ejercicios, guardado en este navegador */
    let hechos = {};
    try { hechos = JSON.parse(localStorage.getItem('nociones-ejercicios')) || {}; } catch { /* sin almacenamiento */ }
    document.querySelectorAll('input[data-ej]').forEach((c) => {
      c.checked = !!hechos[c.dataset.ej];
      c.onchange = () => {
        if (c.checked) hechos[c.dataset.ej] = 1; else delete hechos[c.dataset.ej];
        try { localStorage.setItem('nociones-ejercicios', JSON.stringify(hechos)); } catch { /* idem */ }
      };
    });
    document.querySelectorAll('[data-lista]').forEach((s) => {
      const ids = s.dataset.lista.split(' ');
      s.textContent = `${ids.filter((i) => hechos[i]).length} de ${ids.length} ejercicios`;
    });
  });
})();
