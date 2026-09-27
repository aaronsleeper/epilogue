/* ═══════════════════════════════════════════════════════════════════
   STRUCTURAL COLOR — brand.js
   Behavior for the stable primitives (theme toggle · orb · rail · reveal ·
   flight comets) + the hand-crafted novel bits (the generative raven).
   Auto-inits on DOMContentLoaded against convention IDs/classes.
   ═══════════════════════════════════════════════════════════════════ */
(() => {
  "use strict";
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const themeName = () => root.getAttribute('data-theme') || 'aurora';

  /* ── theme: ?theme= deep-link, then Aurora ⇄ Feather toggle ── */
  const qTheme = new URLSearchParams(location.search).get('theme');
  if (qTheme === 'feather' || qTheme === 'aurora') root.setAttribute('data-theme', qTheme);
  const tog = document.getElementById('toggle'), lbl = document.getElementById('toggle-label');
  if (lbl) lbl.textContent = themeName() === 'aurora' ? 'Aurora' : 'Feather';
  if (tog) tog.addEventListener('click', () => {
    const next = themeName() === 'aurora' ? 'feather' : 'aurora';
    root.setAttribute('data-theme', next);
    if (lbl) lbl.textContent = next === 'aurora' ? 'Aurora' : 'Feather';
  });

  /* ── cursor "catch the light" — hero orb + rail highlight ── */
  const hero = document.querySelector('.hero'), catch_ = document.getElementById('catch'), rail = document.getElementById('rail');
  if (hero && catch_){
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      catch_.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      catch_.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
      catch_.classList.add('lit');
    }, {passive:true});
    hero.addEventListener('pointerleave', () => catch_.classList.remove('lit'));
  }
  if (rail) window.addEventListener('pointermove', e => {
    rail.style.setProperty('--rx', (e.clientX / window.innerWidth * 100) + '%');
  }, {passive:true});

  /* ── flight paths: exact dash + travelling comets ── */
  const flight = document.getElementById('flight');
  if (flight){
    const pA = flight.querySelector('.pathA'), pB = flight.querySelector('.pathB');
    flight.querySelectorAll('.pathline').forEach(p => p.style.setProperty('--len', p.getTotalLength()));
    const cometA = document.getElementById('cometA'), cometB = document.getElementById('cometB');
    if (pA && pB && cometA && cometB){
      const lenA = pA.getTotalLength(), lenB = pB.getTotalLength();
      let t0 = null;
      const run = ts => {
        if (t0 === null) t0 = ts;
        const t = ((ts - t0) / 2600) % 1;
        const a = pA.getPointAtLength(t*lenA), b = pB.getPointAtLength(t*lenB);
        cometA.setAttribute('cx', a.x); cometA.setAttribute('cy', a.y);
        cometB.setAttribute('cx', b.x); cometB.setAttribute('cy', b.y);
        requestAnimationFrame(run);
      };
      if (!reduce) requestAnimationFrame(run);
    }
  }

  /* ── scroll reveals + flight trigger ── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.id === 'flight') en.target.classList.add('drawn');
      io.unobserve(en.target);
    });
  }, {threshold:0.28, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
  if (flight){ if (reduce) flight.classList.add('drawn'); else io.observe(flight); }

  /* ═════════════════════════════════════════════════════════════════
     GENERATIVE RAVEN — hand-crafted (moving bit): authored silhouette
     → vertex-star constellation + scattered field + lens flare.
     ═════════════════════════════════════════════════════════════════ */
  const cv = document.getElementById('field');
  if (!cv) return;
  const ctx = cv.getContext('2d');

  const RAMPS = {
    aurora:  ['#F06BB7','#8F6CF0','#5E7CFF','#3FC6E0','#3EDBA8'],
    feather: ['#C93B92','#6B4FD8','#3D5FE0','#0E7F9E','#0F8A64']
  };
  const currentRamp = () => RAMPS[themeName()] || RAMPS.aurora;
  const hex2rgb = h => { const n = parseInt(h.slice(1),16); return [(n>>16)&255,(n>>8)&255,n&255]; };
  const rampRGB = r => r.map(hex2rgb);
  function sampleRamp(rgb, t){
    t = t - Math.floor(t);
    const seg = rgb.length - 1, x = t*seg; let i = Math.floor(x); const f = x - i;
    if (i >= seg) i = seg - 1;
    const a = rgb[i], b = rgb[i+1];
    return [a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f, a[2]+(b[2]-a[2])*f];
  }
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const rnd = mulberry32(0x5eed17);
  const jit = a => (rnd()-0.5)*a;

  /* authored raven silhouette (normalized; cx=0, y down, head=-y) */
  const RIGHT = [
    [0.000,-0.560],[0.062,-0.470],[0.096,-0.360],[0.100,-0.250],[0.078,-0.170],[0.108,-0.120],
    [0.300,-0.230],[0.500,-0.300],[0.700,-0.330],[0.848,-0.300],[0.916,-0.238],
    [1.010,-0.150],[0.930,-0.108],[0.988,-0.030],[0.884, 0.006],[0.902, 0.096],[0.792, 0.120],[0.788, 0.196],[0.700, 0.196],
    [0.520, 0.238],[0.360, 0.276],[0.180, 0.300],[0.132, 0.352],
    [0.116, 0.470],[0.092, 0.640],[0.052, 0.760],[0.000, 0.820]
  ];
  const contour = [];
  RIGHT.forEach(p => contour.push([p[0], p[1]]));
  for (let i = RIGHT.length - 2; i >= 1; i--) contour.push([-RIGHT[i][0], RIGHT[i][1]]);
  function inside(x, y){
    let c = false;
    for (let i = 0, j = contour.length - 1; i < contour.length; j = i++){
      const xi = contour[i][0], yi = contour[i][1], xj = contour[j][0], yj = contour[j][1];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  }

  // VERTEX STARS — the anatomy, jittered off the perfect outline
  const stars = [];
  for (let i = 0; i < contour.length; i++){
    const x = contour[i][0], y = contour[i][1];
    const bright = Math.abs(x) > 0.74 || y < -0.5 || y > 0.66;
    stars.push({ x:x+jit(0.020), y:y+jit(0.020),
      base:(bright?2.6:1.6)+rnd()*1.0, alpha:(bright?1.0:0.80)-rnd()*0.20,
      tw:0.6+rnd()*1.5, hue:rnd(), ph:x*3.1+y*2.2+jit(0.7), flare:bright && rnd()>0.4 });
  }
  const V = stars.length;
  const cedges = [];
  for (let i = 0; i < V; i++){ if (rnd() > 0.08) cedges.push([i, (i+1) % V]); }

  // FIELD STARS — scattered, ignore the outline
  const field = [];
  let want = 155, tries = 0;
  while (want > 0 && tries < 9000){
    tries++;
    const x = -1.15 + rnd()*2.30, y = -0.72 + rnd()*1.74;
    const ins = inside(x, y);
    if (ins || rnd() < 0.14){
      field.push({ x, y, base:(ins?0.6:0.5)+rnd()*1.1, alpha:(ins?0.5:0.30)*(0.5+rnd()),
        tw:0.5+rnd()*1.9, hue:rnd(), ph:x*4+y*3+jit(1.2) });
      want--;
    }
  }
  const eye = { x:0, y:-0.40 };

  let W=0, H=0, DPR=1, cx=0, cy=0, s=1;
  function resize(){
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.floor(W*DPR); cv.height = Math.floor(H*DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
    if (W < 860){ cx = W*0.5; cy = H*0.34; s = Math.min(W*0.46, H*0.30); }
    else { cx = W*0.72; cy = H*0.46; s = Math.min(W*0.28, H*0.40); }
    s = Math.max(120, s);
  }
  window.addEventListener('resize', resize); resize();
  const PX = n => cx + n.x*s, PY = n => cy + n.y*s;

  function render(time){
    const rgb = rampRGB(currentRamp());
    const light = themeName() === 'feather';
    ctx.clearRect(0,0,W,H);

    // FIELD STARS (behind)
    ctx.save();
    ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
    for (const n of field){
      const tw = 0.55 + 0.45*Math.sin(n.ph + time*n.tw);
      const c = sampleRamp(rgb, 0.5 + 0.4*Math.sin(n.ph + time*0.4) + n.hue*0.16);
      const r = Math.max(0.3, n.base*(s/300));
      ctx.beginPath(); ctx.arc(PX(n),PY(n), r, 0, 6.2832);
      ctx.fillStyle = `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${n.alpha*tw*(light?0.7:1)})`; ctx.fill();
    }
    ctx.restore();

    // CONSTELLATION LINES (faint — suggest, don't trace)
    ctx.save();
    ctx.globalCompositeOperation = light ? 'source-over' : 'screen';
    ctx.lineWidth = 1;
    for (const [i,j] of cedges){
      const a = stars[i], b = stars[j];
      const t = 0.5 + 0.5*Math.sin((a.ph+b.ph)*0.5 + time*0.45);
      const c = sampleRamp(rgb, t*0.9 + 0.02);
      ctx.strokeStyle = `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${light?0.30:0.26})`;
      ctx.beginPath(); ctx.moveTo(PX(a),PY(a)); ctx.lineTo(PX(b),PY(b)); ctx.stroke();
    }
    ctx.restore();

    // VERTEX STARS (+ lens flare)
    ctx.save();
    ctx.globalCompositeOperation = light ? 'source-over' : 'lighter';
    for (const n of stars){
      const tw = 0.7 + 0.5*Math.sin(n.ph*1.3 + time*n.tw);
      const c = sampleRamp(rgb, 0.5 + 0.4*Math.sin(n.ph + time*0.5) + n.hue*0.22);
      const r = n.base*tw*(s/300) + 0.6, px = PX(n), py = PY(n);
      if (n.flare){
        const gr = ctx.createRadialGradient(px,py,0, px,py, r*6);
        gr.addColorStop(0, `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${0.5*tw})`);
        gr.addColorStop(1, `rgba(${c[0]|0},${c[1]|0},${c[2]|0},0)`);
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(px,py, r*6, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${0.20*tw})`; ctx.lineWidth = 0.8;
        const sp = r*4.5;
        ctx.beginPath(); ctx.moveTo(px-sp,py); ctx.lineTo(px+sp,py);
        ctx.moveTo(px,py-sp); ctx.lineTo(px,py+sp); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(px,py, r, 0, 6.2832);
      ctx.fillStyle = `rgba(${c[0]|0},${c[1]|0},${c[2]|0},${n.alpha*(light?0.92:0.96)})`; ctx.fill();
    }
    // EYE — brightest node (Hugin & Munin converge here)
    const ex = cx + eye.x*s, ey = cy + eye.y*s, er = 6*(s/300)+2.4, tw = 0.8 + 0.2*Math.sin(time*1.6);
    const e0 = sampleRamp(rgb, 0.02), e1 = sampleRamp(rgb, 0.30);
    const g = ctx.createRadialGradient(ex,ey,0, ex,ey, er*3.6);
    g.addColorStop(0, `rgba(${e0[0]|0},${e0[1]|0},${e0[2]|0},${0.95*tw})`);
    g.addColorStop(1, `rgba(${e1[0]|0},${e1[1]|0},${e1[2]|0},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex,ey, er*3.6, 0, 6.2832); ctx.fill();
    ctx.fillStyle = `rgba(${e0[0]|0},${e0[1]|0},${e0[2]|0},0.95)`;
    ctx.beginPath(); ctx.arc(ex,ey, er*0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }

  let start = null;
  function frame(ts){ if (start === null) start = ts; render((ts-start)/1000); requestAnimationFrame(frame); }
  if (reduce) render(2.2); else requestAnimationFrame(frame);
  window.addEventListener('resize', () => { if (reduce) render(2.2); });
})();
