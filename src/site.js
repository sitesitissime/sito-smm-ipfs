import * as y from "react";
import * as b from "react-dom/client";
import * as x from "react/jsx-runtime";
function ee({ scene: e }) {
  let t = e.motion.includes(`clouds`), n = e.motion.includes(`stars`), r = e.motion.includes(`water`), i = { "--scene-image": `url("${new URL(e.src, document.baseURI).href}")`, "--scene-horizon": `${e.horizon}vh`, "--scene-dim": e.dim, "--scene-position": e.position ?? `center` };
  return (0, x.jsxs)(`div`, { className: `atmospheric-background motion-${e.motion}`, style: i, "aria-hidden": `true`, children: [(0, x.jsx)(`div`, { className: `scene-photo` }), t && (0, x.jsxs)(`div`, { className: `scene-clouds`, children: [(0, x.jsx)(`span`, {}), (0, x.jsx)(`span`, {}), (0, x.jsx)(`span`, {})] }), n && (0, x.jsxs)(`div`, { className: `scene-stars`, children: [(0, x.jsx)(`span`, {}), (0, x.jsx)(`span`, {})] }), r && (0, x.jsxs)(`div`, { className: `scene-water`, children: [(0, x.jsx)(`div`, {}), (0, x.jsx)(`span`, {})] })] }, e.id);
}
function S({ scenes: e, activeId: t, isAutomatic: n, onSelect: r, onReset: i }) {
  let [a, o] = (0, y.useState)(false), s = (0, y.useRef)(null), c = e.find((e2) => e2.id === t);
  return (0, y.useEffect)(() => {
    let e2 = (e3) => {
      e3.key === `Escape` && o(false);
    }, t2 = (e3) => {
      a && s.current && !s.current.contains(e3.target) && o(false);
    };
    return window.addEventListener(`keydown`, e2), window.addEventListener(`pointerdown`, t2), () => {
      window.removeEventListener(`keydown`, e2), window.removeEventListener(`pointerdown`, t2);
    };
  }, [a]), (0, x.jsxs)(`div`, { className: `background-picker`, ref: s, children: [(0, x.jsxs)(`button`, { className: `background-picker-trigger`, type: `button`, "aria-expanded": a, "aria-controls": `background-menu`, onClick: () => o((e2) => !e2), children: [(0, x.jsx)(`span`, { "aria-hidden": `true`, children: `◐` }), (0, x.jsx)(`strong`, { children: `Sfondi` }), (0, x.jsx)(`small`, { children: c ? c.name : `${e.length} proposte` })] }), a && (0, x.jsxs)(`div`, { className: `background-menu`, id: `background-menu`, role: `dialog`, "aria-label": `Prova gli ${e.length} sfondi`, children: [(0, x.jsxs)(`div`, { className: `background-menu-heading`, children: [(0, x.jsxs)(`div`, { children: [(0, x.jsxs)(`span`, { children: [e.length, ` proposte`] }), (0, x.jsx)(`strong`, { children: `Prova uno sfondo` })] }), (0, x.jsx)(`button`, { type: `button`, "aria-label": `Chiudi il menu degli sfondi`, onClick: () => o(false), children: `×` })] }), (0, x.jsx)(`p`, { className: `background-menu-note`, children: n ? `Cambio automatico attivo · ora italiana` : `Anteprima manuale · torna all’automatico quando vuoi` }), (0, x.jsx)(`div`, { className: `background-grid`, children: e.map((e2) => (0, x.jsxs)(`button`, { className: e2.id === t ? `background-option is-active` : `background-option`, type: `button`, "aria-pressed": e2.id === t, onClick: () => r(e2.id), children: [(0, x.jsx)(`span`, { className: `background-option-image`, style: { backgroundImage: `url("${e2.thumbnail}")` }, "aria-hidden": `true` }), (0, x.jsxs)(`span`, { className: `background-option-copy`, children: [(0, x.jsx)(`strong`, { children: e2.name }), (0, x.jsx)(`em`, { children: e2.description })] })] }, e2.id)) }), (0, x.jsx)(`button`, { className: `background-reset`, type: `button`, disabled: n, onClick: i, children: `Usa lo sfondo automatico` })] })] });
}
function C({ as: e = "span", className: t, value: o }) {
  return x.jsx(e, { className: t, children: o });
}
var te = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)), w = (e) => e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;
function ne({ matchServiceCardSpeed: e = false }) {
  let t = (0, y.useRef)(null), n = (0, y.useRef)(null);
  return (0, y.useEffect)(() => {
    let r = t.current, i = n.current, a = r?.parentElement;
    if (!r || !i || !a) return;
    let o = r.getContext(`2d`, { alpha: true }), s = i.getContext(`2d`, { alpha: true });
    if (!o || !s) return;
    let c = 0, l = 1, u = 1, d = 0, f = false, p = [], m = 1, h = () => {
      let t2 = a.querySelector(`.service-icon`);
      if (!t2 || e) {
        i.style.display = `none`;
        return;
      }
      let n2 = a.getBoundingClientRect(), o2 = t2.getBoundingClientRect(), c2 = o2.left - n2.left, l2 = o2.top - n2.top, u2 = Math.max(1, o2.width), d2 = Math.max(1, o2.height), f2 = Math.ceil(u2 * m), p2 = Math.ceil(d2 * m);
      (i.width !== f2 || i.height !== p2) && (i.width = f2, i.height = p2), i.style.display = `block`, i.style.left = `${c2}px`, i.style.top = `${l2}px`, i.style.width = `${u2}px`, i.style.height = `${d2}px`, s.setTransform(1, 0, 0, 1, 0, 0), s.clearRect(0, 0, f2, p2), s.drawImage(r, c2 * m, l2 * m, u2 * m, d2 * m, 0, 0, f2, p2);
    }, g = () => {
      let t2 = a.querySelector(`.service-icon`);
      if (!t2 || e) return;
      let n2 = a.getBoundingClientRect(), r2 = t2.getBoundingClientRect();
      o.clearRect(r2.left - n2.left, r2.top - n2.top, r2.width, r2.height);
    }, _ = () => {
      l = Math.max(1, a.clientWidth), u = Math.max(1, a.clientHeight), m = Math.min(Math.max(window.devicePixelRatio || 1, 1), 3), r.width = Math.ceil(l * m), r.height = Math.ceil(u * m), r.style.width = `${l}px`, r.style.height = `${u}px`, o.setTransform(m, 0, 0, m, 0, 0), h();
    }, v = (t2) => {
      let n2 = a.getBoundingClientRect(), r2 = t2.clientX - n2.left < l / 2 ? 1 : -1, i2 = document.querySelector(`.services-grid article`)?.clientWidth || l, o2 = e ? Math.max(1, l / i2) : 1;
      p = Array.from({ length: 11 }, (t3, n3) => {
        let i3 = te((n3 + Math.random() * 1.8) / 12.2 + (Math.random() - 0.5) * 0.28, 0.1, 0.9);
        return { delay: Math.random() * 0.34 + n3 % 3 * 0.045, duration: (2.5 + Math.random()) * o2, direction: r2, startY: i3, endY: te(i3 + (Math.random() - 0.5) * 0.42, 0.08, 0.92), size: 3.8 + Math.random() * 5.4, phase: Math.random() * Math.PI * 2, wobble: 3 + Math.random() * 10, hue: [`#ff2d2d`, `#ff4a31`, `#e51828`, `#ff6845`][n3 % 4], alpha: 0.58 + Math.random() * 0.38, curious: !e && n3 === 10 };
      });
    }, y2 = (e2, t2) => {
      let n2 = a.querySelector(`.service-icon`);
      if (!t2.curious || !n2) return null;
      let r2 = a.getBoundingClientRect(), i2 = n2.getBoundingClientRect(), o2 = i2.left - r2.left + i2.width / 2, s2 = i2.top - r2.top + i2.height / 2, c2 = t2.size * 3.5, u2 = t2.direction === 1 ? -c2 : l + c2, d2 = t2.direction === 1 ? l + c2 : -c2, f2 = o2 - t2.direction * (i2.width * 0.42), p2 = o2 + t2.direction * (i2.width * 0.18);
      if (e2 < 0.56) {
        let t3 = w(e2 / 0.56);
        return { x: u2 + (f2 - u2) * t3, y: s2 + 12 + Math.sin(Math.PI * t3) * 2, turn: 1 };
      }
      if (e2 < 0.67) {
        let n3 = w((e2 - 0.56) / 0.11);
        return { x: f2 + t2.direction * 3 * Math.sin(Math.PI * n3), y: s2 + 12 - Math.sin(Math.PI * n3) * 3, turn: 1 };
      }
      if (e2 < 0.75) {
        let n3 = w((e2 - 0.67) / 0.08);
        return { x: f2 - t2.direction * 10 * n3, y: s2 + 12 + Math.sin(Math.PI * n3) * 2, turn: 1 };
      }
      if (e2 < 0.9) {
        let n3 = w((e2 - 0.75) / 0.15), r3 = f2 - t2.direction * 10;
        return { x: r3 + (p2 - r3) * n3, y: s2 + 12 - 4 * Math.sin(Math.PI * n3), turn: 1 };
      }
      let m2 = w((e2 - 0.9) / 0.1);
      return { x: p2 + (d2 - p2) * m2, y: s2 + 8, turn: 1 };
    }, b2 = (e2, t2, n2) => {
      let r2 = w(t2), i2 = y2(t2, e2), a2 = e2.size * 3.5, s2 = e2.direction === 1 ? -a2 : l + a2, c2 = e2.direction === 1 ? l + a2 : -a2, d2 = i2?.x ?? s2 + (c2 - s2) * r2, f2 = u * (e2.startY + (e2.endY - e2.startY) * r2), p2 = i2?.y ?? f2 + Math.sin(r2 * Math.PI * 3.2 + e2.phase + n2 * 2.1) * e2.wobble * Math.sin(Math.PI * t2), m2 = Math.min(1, t2 / 0.1, (1 - t2) / 0.12), h2 = Math.sin(n2 * 10 + e2.phase) * 0.24, g2 = e2.direction * (i2?.turn ?? 1);
      o.save(), o.translate(d2, p2), o.scale(g2, 1), i2 || o.rotate(Math.atan2((e2.endY - e2.startY) * u, l)), o.globalAlpha = te(m2) * e2.alpha, o.shadowColor = `rgba(255, 55, 38, 0.72)`, o.shadowBlur = e2.size * 1.2, o.beginPath(), o.ellipse(0, 0, e2.size * 1.65, e2.size * 0.72, 0, 0, Math.PI * 2), o.fillStyle = e2.hue, o.fill(), o.beginPath(), o.moveTo(-e2.size * 1.35, 0), o.lineTo(-e2.size * (2.55 + h2), -e2.size * (0.95 - h2)), o.lineTo(-e2.size * (2.45 - h2), e2.size * (0.95 + h2)), o.closePath(), o.fill(), o.beginPath(), o.ellipse(e2.size * 0.45, -e2.size * 0.22, e2.size * 0.34, e2.size * 0.15, -0.3, 0, Math.PI * 2), o.fillStyle = `rgba(255, 190, 145, 0.58)`, o.fill(), o.shadowBlur = 0, o.beginPath(), o.arc(e2.size * 0.92, -e2.size * 0.2, Math.max(0.65, e2.size * 0.09), 0, Math.PI * 2), o.fillStyle = `#2a0505`, o.fill(), o.restore();
    }, x2 = (e2) => {
      let t2 = (e2 - d) / 1e3;
      o.clearRect(0, 0, l, u);
      let n2 = false;
      p.forEach((e3) => {
        let r3 = (t2 - e3.delay) / e3.duration;
        r3 < 0 || r3 > 1 || (n2 = true, b2(e3, r3, t2));
      }), h(), g();
      let r2 = Math.max(...p.map((e3) => e3.delay + e3.duration));
      n2 || t2 <= r2 + 0.05 ? c = requestAnimationFrame(x2) : (f = false, o.clearRect(0, 0, l, u), h());
    }, ee2 = (e2) => {
      f || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches || e2.type === `pointerdown` && e2.pointerType !== `touch` || (f = true, _(), v(e2), d = performance.now(), c = requestAnimationFrame(x2));
    }, S2 = new ResizeObserver(_);
    return S2.observe(a), a.addEventListener(`pointerenter`, ee2), a.addEventListener(`pointerdown`, ee2, { passive: true }), _(), () => {
      cancelAnimationFrame(c), S2.disconnect(), a.removeEventListener(`pointerenter`, ee2), a.removeEventListener(`pointerdown`, ee2);
    };
  }, [e]), (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(`canvas`, { ref: t, className: `service-fish-canvas`, "aria-hidden": `true` }), (0, x.jsx)(`canvas`, { ref: n, className: `service-fish-lens`, "aria-hidden": `true` })] });
}
var T = (e, t) => e + Math.random() * (t - e), re = [`bubbles/edge-fit/bubble-edge-4k-01.png`, `bubbles/edge-fit/bubble-edge-4k-02.png`, `bubbles/edge-fit/bubble-edge-4k-03.png`, `bubbles/edge-fit/bubble-edge-4k-05.png`];
function ie({ scene: e }) {
  let t = (0, y.useRef)(null);
  (0, y.useEffect)(() => {
    let e2 = document.querySelectorAll(`#bubble-fisheye-map, #card-fisheye-map`);
    if (!e2.length) return;
    let t2 = document.createElement(`canvas`);
    t2.width = 384, t2.height = 384;
    let n2 = t2.getContext(`2d`);
    if (!n2) return;
    let r2 = n2.createImageData(384, 384), i = 383 / 2;
    for (let e3 = 0; e3 < 384; e3 += 1) for (let t3 = 0; t3 < 384; t3 += 1) {
      let n3 = (t3 - i) / i, a2 = (e3 - i) / i, o = Math.hypot(n3, a2), s = o < 1 ? (1 - o * o) ** 0.72 : 0, c = (e3 * 384 + t3) * 4;
      r2.data[c] = Math.round(128 - n3 * s * 127), r2.data[c + 1] = Math.round(128 - a2 * s * 127), r2.data[c + 2] = 128, r2.data[c + 3] = 255;
    }
    n2.putImageData(r2, 0, 0);
    let a = t2.toDataURL(`image/png`);
    e2.forEach((e3) => {
      e3.setAttribute(`href`, a), e3.setAttributeNS(`http://www.w3.org/1999/xlink`, `href`, a);
    });
  }, []), (0, y.useEffect)(() => {
    let e2 = t.current;
    if (!e2) return;
    let n2 = /* @__PURE__ */ new Set(), r2 = /* @__PURE__ */ new Map(), i = 0, a = false, o = 0, s = () => {
      let t2 = e2.closest(`.site-shell`);
      if (!t2) {
        a || (o = window.requestAnimationFrame(s));
        return;
      }
      let i2 = t2.getBoundingClientRect(), c2 = Array.from(t2.querySelectorAll(`.service-fish-canvas`)).filter((e3) => !e3.closest(`.bubble-field`));
      n2.forEach((e3) => {
        let n3 = e3.getBoundingClientRect(), a2 = r2.get(e3);
        if (!a2) return;
        let o2 = a2.classList.contains(`is-bubble-anchored`);
        a2.style.left = o2 ? `0px` : `${n3.left}px`, a2.style.top = o2 ? `0px` : `${n3.top}px`, a2.style.width = o2 ? `100%` : `${n3.width}px`, a2.style.height = o2 ? `100%` : `${n3.height}px`, a2.style.opacity = o2 ? `1` : window.getComputedStyle(e3).opacity;
        let s2 = a2.querySelector(`.bubble-lens-document`), l2 = a2.querySelector(`.bubble-lens-background`);
        l2 && (l2.style.width = `${window.innerWidth}px`, l2.style.height = `${window.innerHeight}px`, l2.style.transform = `translate3d(${-n3.left}px, ${-n3.top}px, 0)`), s2 && (a2.style.setProperty(`--lens-screen-x`, `${-n3.left}px`), a2.style.setProperty(`--lens-screen-y`, `${-n3.top}px`), a2.style.setProperty(`--lens-screen-width`, `${window.innerWidth}px`), a2.style.setProperty(`--lens-screen-height`, `${window.innerHeight}px`), s2.style.width = `${i2.width}px`, s2.style.minHeight = `${t2.scrollHeight}px`, s2.style.transform = `translate3d(${i2.left - n3.left}px, ${i2.top - n3.top}px, 0)`, Array.from(s2.querySelectorAll(`.service-fish-canvas`)).forEach((e4, t3) => {
          let n4 = c2[t3];
          if (!n4) return;
          (e4.width !== n4.width || e4.height !== n4.height) && (e4.width = n4.width, e4.height = n4.height);
          let r3 = e4.getContext(`2d`, { alpha: true });
          r3 && (r3.clearRect(0, 0, e4.width, e4.height), r3.drawImage(n4, 0, 0));
        }));
      }), a || (o = window.requestAnimationFrame(s));
    }, c = () => {
      let t2 = e2.closest(`.site-shell`);
      if (!t2) return null;
      let n3 = document.createElement(`span`);
      n3.className = `bubble-live-lens`, n3.setAttribute(`aria-hidden`, `true`);
      let r3 = document.createElement(`span`);
      r3.className = `bubble-lens-optics`;
      let i2 = document.createElement(`span`);
      i2.className = `bubble-lens-background`, r3.append(i2);
      let a2 = t2.cloneNode(true);
      return a2.className = `${t2.className} bubble-lens-document`, a2.removeAttribute(`id`), a2.querySelectorAll(`.bubble-field, .bubble-filter-defs, .background-picker, .atmospheric-background, .ambient, .portfolio-showcase-next, .portfolio-slats, .portfolio-slice-reveal, button`).forEach((e3) => e3.remove()), a2.querySelectorAll(`[id]`).forEach((e3) => e3.removeAttribute(`id`)), a2.querySelectorAll(`[contenteditable]`).forEach((e3) => e3.removeAttribute(`contenteditable`)), r3.append(a2), n3.append(r3), n3;
    }, l = (e3) => {
      n2.delete(e3), r2.get(e3)?.remove(), r2.delete(e3), e3.remove();
    }, u = (e3) => {
      let t2 = e3.currentTarget;
      if (t2.dataset.popping === `true`) return;
      e3.preventDefault(), e3.stopPropagation(), t2.dataset.popping = `true`;
      let n3 = r2.get(t2);
      n3 && (n3.style.display = `none`, n3.remove(), r2.delete(t2)), t2.querySelector(`.bubble-surface`)?.remove();
      let i2 = t2.getBoundingClientRect(), a2 = e3, o2 = typeof a2.clientX == `number` ? (a2.clientX - i2.left) / i2.width * 100 : 50, s2 = typeof a2.clientY == `number` ? (a2.clientY - i2.top) / i2.height * 100 : 50;
      t2.style.setProperty(`--impact-x`, `${Math.max(0, Math.min(100, o2)).toFixed(2)}%`), t2.style.setProperty(`--impact-y`, `${Math.max(0, Math.min(100, s2)).toFixed(2)}%`), t2.style.animation = `none`, t2.style.left = `${i2.left}px`, t2.style.top = `${i2.top}px`, t2.style.bottom = `auto`, t2.style.transform = `none`, t2.offsetWidth, t2.style.animation = ``, t2.classList.add(`is-popping`);
    }, d = () => {
      a || (i = window.setTimeout(f, T(2800, 6e3)));
    }, f = () => {
      if (!a) {
        if (n2.size < 4) {
          let t2 = document.createElement(`button`), i2 = window.innerWidth < 700, a2 = Math.round(i2 ? T(62, 136) : T(88, 190)), o2 = Math.round(T(i2 ? -42 : -92, i2 ? 42 : 92)), s2 = T(7, 93);
          t2.type = `button`, t2.className = `glass-bubble`, t2.setAttribute(`aria-label`, `Scoppia la bolla`), t2.style.setProperty(`--bubble-size`, `${a2}px`), t2.style.setProperty(`--bubble-left`, `${s2}%`), t2.style.setProperty(`--bubble-drift-a`, `${o2 * -0.34}px`), t2.style.setProperty(`--bubble-drift-b`, `${o2 * 0.54}px`), t2.style.setProperty(`--bubble-drift-end`, `${o2}px`), t2.dataset.horizontalDirection = String(Math.sign(o2) || 1), t2.style.setProperty(`--bubble-duration`, `${T(13.5, 20).toFixed(2)}s`), t2.style.setProperty(`--bubble-hue`, `${Math.round(T(-24, 38))}deg`);
          let d2 = document.createElement(`span`);
          d2.className = `bubble-surface`, d2.setAttribute(`aria-hidden`, `true`);
          let f2 = c();
          f2 && (r2.set(t2, f2), i2 ? (f2.classList.add(`is-bubble-anchored`), t2.append(f2)) : e2.append(f2));
          let p = document.createElement(`img`);
          p.className = `bubble-photo`, p.alt = ``, p.draggable = false, p.src = new URL(re[Math.floor(Math.random() * re.length)], document.baseURI).href, d2.append(p), t2.append(d2);
          let m = document.createElement(`span`);
          m.className = `bubble-pop-rim`, m.setAttribute(`aria-hidden`, `true`), t2.append(m);
          let h = document.createElement(`span`);
          h.className = `bubble-droplets`, h.setAttribute(`aria-hidden`, `true`);
          let g = Math.round(T(36, 46));
          for (let e3 = 0; e3 < g; e3 += 1) {
            let t3 = document.createElement(`i`), n3 = 360 / g * e3 + T(-4.5, 4.5), r3 = n3 * Math.PI / 180, i3 = T(42, 49);
            t3.style.setProperty(`--drop-angle`, `${n3.toFixed(2)}deg`), t3.style.setProperty(`--drop-origin-x`, `${(50 + Math.cos(r3) * i3).toFixed(2)}%`), t3.style.setProperty(`--drop-origin-y`, `${(50 + Math.sin(r3) * i3).toFixed(2)}%`), t3.style.setProperty(`--drop-distance`, `${Math.round(a2 * T(0.38, 0.82))}px`), t3.style.setProperty(`--drop-size`, `${T(1, 3.8).toFixed(1)}px`), t3.style.setProperty(`--drop-delay`, `${Math.round(T(0, 30))}ms`), t3.style.setProperty(`--drop-wobble`, `${T(-9, 9).toFixed(2)}deg`), h.append(t3);
          }
          t2.append(h), t2.addEventListener(`pointerdown`, u), t2.addEventListener(`click`, u), t2.addEventListener(`animationend`, (e3) => {
            (e3.animationName === `bubble-rise` || e3.animationName === `bubble-pop-complete`) && l(t2);
          }), n2.add(t2), e2.append(t2);
        }
        d();
      }
    };
    return i = window.setTimeout(f, 900), o = window.requestAnimationFrame(s), () => {
      a = true, window.clearTimeout(i), window.cancelAnimationFrame(o), n2.forEach((e3) => e3.remove()), n2.clear(), r2.forEach((e3) => e3.remove()), r2.clear();
    };
  }, [e?.id]);
  let n = e ? new URL(e.src, document.baseURI).href : null, r = n ? { "--bubble-scene-image": `url("${n}")`, "--bubble-scene-position": e.position ?? `center` } : void 0;
  return (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(`svg`, { className: `bubble-filter-defs`, "aria-hidden": `true`, children: (0, x.jsxs)(`defs`, { children: [(0, x.jsxs)(`filter`, { id: `bubble-refraction`, x: `0`, y: `0`, width: `100%`, height: `100%`, colorInterpolationFilters: `sRGB`, children: [(0, x.jsx)(`feImage`, { id: `bubble-fisheye-map`, x: `0`, y: `0`, width: `100%`, height: `100%`, preserveAspectRatio: `none`, result: `fisheyeMap` }), (0, x.jsx)(`feDisplacementMap`, { in: `SourceGraphic`, in2: `fisheyeMap`, scale: `42`, xChannelSelector: `R`, yChannelSelector: `G` })] }), (0, x.jsxs)(`filter`, { id: `card-refraction`, x: `0`, y: `0`, width: `100%`, height: `100%`, colorInterpolationFilters: `sRGB`, children: [(0, x.jsx)(`feImage`, { id: `card-fisheye-map`, x: `0`, y: `0`, width: `100%`, height: `100%`, preserveAspectRatio: `none`, result: `fisheyeMap` }), (0, x.jsx)(`feDisplacementMap`, { in: `SourceGraphic`, in2: `fisheyeMap`, scale: `92`, xChannelSelector: `R`, yChannelSelector: `G` })] })] }) }), (0, x.jsx)(`div`, { className: `bubble-field`, ref: t, style: r, "aria-label": `Bolle fotorealistiche interattive` })] });
}
var ae = [{ id: `deserto-dorato`, number: `01`, name: `Deserto dorato`, description: `Dune e temporale`, src: `assets/scenes/scene-03.webp`, thumbnail: `assets/scenes/scene-03-thumb.webp`, motion: `clouds`, horizon: 64, dim: 0.29 }, { id: `orizzonte-lunare`, number: `02`, name: `Orizzonte marziano`, description: `Marte e Terra lontana`, src: `assets/scenes/scene-10.webp`, thumbnail: `assets/scenes/scene-10-thumb.webp`, motion: `stars`, horizon: 66, dim: 0.18 }, { id: `mare-nuvole`, number: `03`, name: `Mare di nuvole`, description: `Alba in quota`, src: `assets/scenes/scene-11.webp`, thumbnail: `assets/scenes/scene-11-thumb.webp`, motion: `clouds`, horizon: 74, dim: 0.34 }, { id: `lago-rosa`, number: `04`, name: `Lago rosa`, description: `Crepuscolo salato`, src: `assets/scenes/scene-17.webp`, thumbnail: `assets/scenes/scene-17-thumb.webp`, motion: `clouds-water`, horizon: 53, dim: 0.33 }, { id: `mare-bioluminescente`, number: `05`, name: `Mare bioluminescente`, description: `Riva e galassia`, src: `assets/scenes/scene-19.webp`, thumbnail: `assets/scenes/scene-19-thumb.webp`, motion: `stars-water`, horizon: 55, dim: 0.2 }, { id: `prato-viola`, number: `06`, name: `Prato viola`, description: `Nuvole mammatus`, src: `assets/scenes/scene-20.webp`, thumbnail: `assets/scenes/scene-20-thumb.webp`, motion: `clouds`, horizon: 65, dim: 0.31 }], oe = { page: [`services`, `process`], services: [`service.3`, `service.1`, `service.2`], process: [`process.1`, `process.2`, `process.3`, `process.4`] }, se = [{ start: 300, id: `mare-nuvole` }, { start: 600, id: `deserto-dorato` }, { start: 990, id: `prato-viola` }, { start: 1155, id: `lago-rosa` }, { start: 1290, id: `mare-bioluminescente` }, { start: 195, id: `orizzonte-lunare` }], ce = { "brand.name": `Meridian Blue Orca`, "nav.services": `Servizi`, "hero.services": `Social media · siti web · app · biglietti da visita · poster pubblicitari`, "hero.eyebrow": `Hai un progetto?`, "hero.title": `Facciamo diventare`, "hero.titleAccent": `impossibile non ripensarci!`, "hero.intro": `Quando ti serve qualcosa, il primo posto in cui lo cerchi è online. Allora perché non sei qui per farti trovare?`, "hero.cta": `Scopri i servizi`, "services.label": `Servizi`, "services.title": `La tua identità, sulla bocca di tutto il settore.`, "services.subtitle": `Il perimetro definitivo viene stabilito nel preventivo: niente costi o consegne lasciati impliciti.`, "service.1.title": `Grafica e identità`, "service.1.description": `Vuoi un poster a cui la gente fa la foto per mandarla agli amici, lo so.
Io posso farlo.`, "service.1.item1": `Locandine pubblicitarie e loghi`, "service.1.item2": `Biglietti da visita`, "service.1.item3": `Loghi`, "service.1.item4": `Portfolio`, "service.2.title": `Gestione social`, "service.2.description": `Pubblicazione coordinata di ciò che offri su tutte le piattaforme, unita alle mie competenze nella psicologia e dell'economia.`, "service.2.item1": `Social Media`, "service.2.item2": `eCommerce`, "service.2.item3": `Report essenziale`, "service.3.title": `Essere tra i primi risultati di ricerca`, "service.3.description": `Oltre il 40% delle piccole attività in italia non possiede un sito web dedicato e una presenza professionale sui social media. Vuoi avere un vantaggio sleale?`, "service.3.item1": `Siti web`, "service.3.item2": `App`, "service.3.item3": `Vetrine digitali`, "process.label": `Metodo`, "process.title": `Molto meno lavoro di quanto pensi:
mi occuperò io di tutto quanto.`, "process.1.title": `1. Parliamone!`, "process.1.description": `Qual è la tua priorità, e quali sono i problemi che posso risolvere?`, "process.2.title": `2. Lavori in corso...`, "process.2.description": `Dimmi ciò che vuoi, farò tutto io man mano che esporrai le tue idee e ciò che vuoi modificato.`, "process.3.title": `3. Pubblicazione`, "process.3.description": `Riusciranno davvero a scordarsi di te?`, "process.4.title": `4. Mantenimento`, "process.4.description": `Se lo vorrai, continuerò a gestire e aggiornare il sito per te. Più pubblico, meno preoccupazioni.`, "footer.description": `Portfolio dimostrativo · Grafica · Social media · Web`, "footer.back": `Torna su ↑` };
function le(e = /* @__PURE__ */ new Date()) {
  let t = new Intl.DateTimeFormat(`en-GB`, { timeZone: `Europe/Rome`, hour: `2-digit`, minute: `2-digit`, hourCycle: `h23` }).formatToParts(e), n = Number(t.find((e2) => e2.type === `hour`)?.value ?? 0), r = Number(t.find((e2) => e2.type === `minute`)?.value ?? 0);
  return n * 60 + r;
}
function E(e = /* @__PURE__ */ new Date()) {
  let t = le(e), n = [...se].sort((e2, t2) => e2.start - t2.start);
  return [...n].reverse().find((e2) => t >= e2.start)?.id ?? n.at(-1)?.id ?? `mare-nuvole`;
}
function D(e) {
  return e.split(`
`).filter((e2) => e2.trim().toLocaleLowerCase(`it`) !== `loghi`).join(`
`).replace(/(?:\s*·\s*)?\bapp\b(?:\s*·\s*)?/gi, ` · `).replace(/\s*·\s*·\s*/g, ` · `).replace(/^\s*·\s*|\s*·\s*$/g, ``).replace(/\s{2,}/g, ` `).trim();
}
function ue(e) {
  return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g, ``).toLocaleLowerCase(`it`).replace(/[^a-z0-9]+/g, `-`).replace(/^-+|-+$/g, ``);
}
function de(e) {
  e.classList.remove(`is-interaction-spinning`), e.offsetWidth, e.classList.add(`is-interaction-spinning`);
}
function fe() {
  const [selected] = y.useState(() => {
    const bg = new URLSearchParams(window.location.search).get("bg");
    return ae.some(scene => scene.id === bg) ? bg : null;
  });
  const [e, t] = y.useState(() => selected ?? E()), [n, r] = y.useState(!selected), i = ce, f = oe;
  y.useEffect(() => {
    if (!n) return;
    let e2 = () => {
      t(E());
    }, r2 = window.setTimeout(e2, 0), i2 = window.setInterval(e2, 3e4);
    return () => {
      window.clearTimeout(r2), window.clearInterval(i2);
    };
  }, [n]);
  let te2 = ae.find((t2) => t2.id === e) ?? null;
  (0, y.useEffect)(() => {
    let e2 = Array.from(document.querySelectorAll(`[data-reveal]`)), t2 = new IntersectionObserver((e3) => {
      e3.forEach((e4) => {
        e4.isIntersecting && (e4.target.classList.add(`is-visible`), t2.unobserve(e4.target));
      });
    }, { rootMargin: `0px 0px -10% 0px`, threshold: 0.12 });
    e2.forEach((e3, n3) => {
      e3.style.setProperty(`--reveal-delay`, `${Math.min(n3 % 3, 2) * 90}ms`), t2.observe(e3);
    });
    let n2 = 0, r2 = () => {
      cancelAnimationFrame(n2), n2 = requestAnimationFrame(() => {
        document.documentElement.style.setProperty(`--scroll-shift`, `${Math.min(window.scrollY * 0.075, 160)}px`);
      });
    };
    return window.addEventListener(`scroll`, r2, { passive: true }), r2(), () => {
      t2.disconnect(), window.removeEventListener(`scroll`, r2), cancelAnimationFrame(n2);
    };
  }, []);
  let w2 = (e2) => {
    t(e2), r(false);
    let n2 = new URL(window.location.href);
    n2.searchParams.set(`bg`, e2), window.history.replaceState(null, ``, `${n2.pathname}${n2.search}${n2.hash}`);
  }, T2 = () => {
    t(E()), r(true);
    let e2 = new URL(window.location.href);
    e2.searchParams.delete(`bg`), window.history.replaceState(null, ``, `${e2.pathname}${e2.search}${e2.hash}`);
  }, A2 = (e2, t2 = {}) => {
    let n2 = D(i[e2]);
    return n2 ? (0, x.jsx)(C, { ...t2, value: n2 }) : null;
  }, ge2 = (e2) => {
    let t2 = D(i[e2]);
    return t2 ? (0, x.jsx)(`li`, { children: (0, x.jsx)(`a`, { className: `service-item-link`, href: `servizi/${ue(t2)}/`, children: (0, x.jsx)(C, { as: `span`, value: t2 }) }) }) : null;
  }, _e2 = { "service.3": (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(`div`, { className: `service-icon`, "aria-hidden": `true`, onPointerEnter: (e2) => {
    e2.pointerType === `mouse` && de(e2.currentTarget);
  }, onClick: (e2) => {
    window.matchMedia(`(hover: none)`).matches && de(e2.currentTarget);
  }, onAnimationEnd: (e2) => {
    e2.animationName === `service-icon-coin-spin` && e2.currentTarget.classList.remove(`is-interaction-spinning`);
  }, children: (0, x.jsxs)(`svg`, { className: `service-icon-symbol`, viewBox: `0 0 48 48`, children: [(0, x.jsx)(`circle`, { cx: `20`, cy: `20`, r: `11.5` }), (0, x.jsx)(`path`, { d: `M28.5 28.5 39 39` })] }) }), A2(`service.3.title`, { as: `h3` }), A2(`service.3.description`, { as: `p`, multiline: true }), (0, x.jsxs)(`ul`, { children: [ge2(`service.3.item1`), ge2(`service.3.item2`), ge2(`service.3.item3`)] })] }), "service.2": (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(`div`, { className: `service-icon`, "aria-hidden": `true`, onPointerEnter: (e2) => {
    e2.pointerType === `mouse` && de(e2.currentTarget);
  }, onClick: (e2) => {
    window.matchMedia(`(hover: none)`).matches && de(e2.currentTarget);
  }, onAnimationEnd: (e2) => {
    e2.animationName === `service-icon-coin-spin` && e2.currentTarget.classList.remove(`is-interaction-spinning`);
  }, children: (0, x.jsxs)(`svg`, { className: `service-icon-symbol`, viewBox: `0 0 48 48`, children: [(0, x.jsx)(`circle`, { cx: `24`, cy: `24`, r: `16` }), (0, x.jsx)(`path`, { d: `M8 24h32M24 8c5 4.4 8 9.8 8 16s-3 11.6-8 16M24 8c-5 4.4-8 9.8-8 16s3 11.6 8 16` })] }) }), A2(`service.2.title`, { as: `h3` }), A2(`service.2.description`, { as: `p`, multiline: true }), (0, x.jsxs)(`ul`, { children: [ge2(`service.2.item1`), ge2(`service.2.item2`)] })] }), "service.1": (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(`div`, { className: `service-icon`, "aria-hidden": `true`, onPointerEnter: (e2) => {
    e2.pointerType === `mouse` && de(e2.currentTarget);
  }, onClick: (e2) => {
    window.matchMedia(`(hover: none)`).matches && de(e2.currentTarget);
  }, onAnimationEnd: (e2) => {
    e2.animationName === `service-icon-coin-spin` && e2.currentTarget.classList.remove(`is-interaction-spinning`);
  }, children: (0, x.jsx)(`span`, { className: `service-icon-symbol`, children: `◇` }) }), A2(`service.1.title`, { as: `h3` }), A2(`service.1.description`, { as: `p`, multiline: true }), (0, x.jsxs)(`ul`, { children: [ge2(`service.1.item1`), ge2(`service.1.item2`), ge2(`service.1.item3`), ge2(`service.1.item4`)] })] }) }, ve2 = { "process.1": (0, x.jsxs)(x.Fragment, { children: [A2(`process.1.title`, { as: `strong` }), A2(`process.1.description`, { as: `p`, multiline: true })] }), "process.2": (0, x.jsxs)(x.Fragment, { children: [A2(`process.2.title`, { as: `strong` }), A2(`process.2.description`, { as: `p`, multiline: true })] }), "process.3": (0, x.jsxs)(x.Fragment, { children: [A2(`process.3.title`, { as: `strong` }), A2(`process.3.description`, { as: `p`, multiline: true })] }), "process.4": (0, x.jsxs)(x.Fragment, { children: [A2(`process.4.title`, { as: `strong` }), A2(`process.4.description`, { as: `p`, multiline: true })] }) }, ye2 = D(i[`hero.services`]).split(/\s*·\s*|\n+/).map((e2) => e2.trim()).filter(Boolean);
  ye2.some((e2) => e2.toLocaleLowerCase(`it`) === `portfolio`) || ye2.push(`Portfolio`);
  let be2 = { services: (0, x.jsxs)(`section`, { className: `services-section`, id: `servizi`, children: [(0, x.jsxs)(`div`, { className: `section-heading`, "data-reveal": true, children: [A2(`services.title`, { as: `h2`, multiline: true }), A2(`services.subtitle`, { multiline: true })] }), (0, x.jsx)(`div`, { className: `services-grid`, children: f.services.map((e2) => (0, x.jsxs)(`article`, { "data-reveal": true, children: [(0, x.jsx)(ne, {}), _e2[e2]] }, e2)) })] }), process: (0, x.jsxs)(`section`, { className: `process-section`, children: [(0, x.jsx)(`div`, { className: `section-heading`, "data-reveal": true, children: A2(`process.title`, { as: `h2`, multiline: true }) }), (0, x.jsxs)(`div`, { className: `process-list-wrap`, children: [(0, x.jsx)(ne, { matchServiceCardSpeed: true }), (0, x.jsx)(`ol`, { className: `process-list`, children: f.process.map((e2) => (0, x.jsx)(`li`, { "data-reveal": true, children: ve2[e2] }, e2)) })] })] }), footer: (0, x.jsxs)(`footer`, { children: [(0, x.jsx)(`a`, { className: `wordmark`, href: `#top`, children: A2(`brand.name`) })] }) };
  return (0, x.jsxs)(`main`, { className: te2 ? `site-shell has-scene` : `site-shell`, "data-scene": te2?.id ?? `original`, children: [te2 ? (0, x.jsx)(ee, { scene: te2 }) : (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(`div`, { className: `ambient ambient-one`, "aria-hidden": `true` }), (0, x.jsx)(`div`, { className: `ambient ambient-two`, "aria-hidden": `true` })] }), (0, x.jsx)(ie, { scene: te2 }), (0, x.jsx)(S, { scenes: ae, activeId: e, isAutomatic: n, onSelect: w2, onReset: T2 }), (0, x.jsx)(`header`, { className: `topbar`, children: (0, x.jsx)(`a`, { className: `wordmark`, href: `#top`, "aria-label": `Torna all’inizio`, children: A2(`brand.name`) }) }), (0, x.jsx)(`nav`, { className: `hero-services-line`, "aria-label": `Servizi principali`, children: ye2.map((e2, t2) => (0, x.jsxs)(`span`, { className: `hero-service-item`, children: [t2 > 0 && (0, x.jsx)(`span`, { className: `hero-service-separator`, "aria-hidden": `true`, children: `·` }), (0, x.jsx)(`span`, { children: e2 })] }, `${e2}-${t2}`)) }), (0, x.jsx)(`section`, { className: `hero`, id: `top`, children: (0, x.jsxs)(`div`, { className: `hero-copy`, children: [(0, x.jsxs)(`div`, { className: `hero-heading`, children: [A2(`hero.eyebrow`, { as: `p`, className: `eyebrow` }), (0, x.jsxs)(`h1`, { children: [A2(`hero.title`), ` `, (0, x.jsx)(`em`, { children: A2(`hero.titleAccent`) })] })] }), (0, x.jsx)(`div`, { className: `hero-details`, children: A2(`hero.intro`, { as: `p`, className: `hero-intro`, multiline: true }) })] }) }), f.page.map((e2) => (0, x.jsx)(`div`, { className: `page-section-slot`, children: be2[e2] }, e2))] });
}
var pe = [`01`, `02`, `03`, `04`, `05`, `06`, `08`, `09`, `10`].map((e, t) => ({ id: e, tone: t % 2 == 0 ? `dark` : `light`, desktop: `assets/portfolio-v2/desktop/desktop-${e}.png`, mobile: `assets/portfolio-v2/mobile/mobile-${e}.png`, desktopThumb: `assets/portfolio-v2/thumbs/desktop-${e}.webp`, mobileThumb: `assets/portfolio-v2/thumbs/mobile-${e}.webp` }));
function O() {
  let [e, t] = (0, y.useState)(0), [n, r] = (0, y.useState)(false), i = (0, y.useRef)([]), a = pe[e];
  return (0, y.useEffect)(() => {
    if (n) return;
    let e2 = window.setTimeout(() => t((e3) => (e3 + 1) % pe.length), 6e3);
    return () => window.clearTimeout(e2);
  }, [e, n]), (0, y.useEffect)(() => {
    let t2 = pe[(e + 1) % pe.length], n2 = new Image();
    n2.src = t2.desktop;
    let r2 = new Image();
    r2.src = t2.mobile;
  }, [e]), (0, y.useEffect)(() => {
    i.current[e]?.scrollIntoView({ block: `nearest`, behavior: `smooth` });
  }, [e]), (0, x.jsxs)(`section`, { className: `portfolio-rotation`, "data-tone": a.tone, "aria-label": `Portfolio creativi a rotazione`, "aria-live": `polite`, children: [(0, x.jsxs)(`picture`, { className: `portfolio-rotation-slide is-active`, children: [(0, x.jsx)(`source`, { media: `(max-width: 700px)`, srcSet: a.mobile }), (0, x.jsx)(`img`, { src: a.desktop, alt: `Portfolio creativo`, decoding: `async`, fetchPriority: e === 0 ? `high` : `auto` })] }, a.id), (0, x.jsx)(`aside`, { className: `portfolio-filmstrip`, "aria-label": `Seleziona un portfolio`, children: (0, x.jsx)(`div`, { className: `portfolio-filmstrip-track`, children: pe.map((n2, r2) => (0, x.jsxs)(`button`, { type: `button`, className: `portfolio-filmstrip-item${r2 === e ? ` is-active` : ``}`, ref: (e2) => {
    i.current[r2] = e2;
  }, "aria-label": `Apri portfolio ${r2 + 1}`, "aria-current": r2 === e ? `true` : void 0, onClick: () => t(r2), children: [(0, x.jsxs)(`picture`, { children: [(0, x.jsx)(`source`, { media: `(max-width: 700px)`, srcSet: n2.mobileThumb }), (0, x.jsx)(`img`, { src: n2.desktopThumb, alt: ``, loading: `eager`, decoding: `async` })] }), (0, x.jsx)(`span`, { className: `portfolio-filmstrip-number`, "aria-hidden": `true`, children: r2 + 1 })] }, n2.id)) }) }), (0, x.jsxs)(`div`, { className: `portfolio-rotation-controls`, "aria-label": `Controlli portfolio`, children: [(0, x.jsx)(`button`, { type: `button`, className: `portfolio-rotation-control`, "aria-label": `Portfolio precedente`, onClick: () => {
    t((e2) => (e2 - 1 + pe.length) % pe.length);
  }, children: (0, x.jsx)(`span`, { "aria-hidden": `true`, children: `←` }) }), (0, x.jsx)(`button`, { type: `button`, className: `portfolio-rotation-control portfolio-rotation-toggle`, "aria-pressed": n, "aria-label": n ? `Riprendi rotazione portfolio` : `Metti in pausa la rotazione portfolio`, onClick: () => r((e2) => !e2), children: (0, x.jsx)(`span`, { "aria-hidden": `true`, children: n ? `▶` : `Ⅱ` }) }), (0, x.jsx)(`button`, { type: `button`, className: `portfolio-rotation-control`, "aria-label": `Portfolio successivo`, onClick: () => {
    t((e2) => (e2 + 1) % pe.length);
  }, children: (0, x.jsx)(`span`, { "aria-hidden": `true`, children: `→` }) })] })] });
}
var k = [{ start: 300, id: `mare-nuvole` }, { start: 600, id: `deserto-dorato` }, { start: 990, id: `prato-viola` }, { start: 1155, id: `lago-rosa` }, { start: 1290, id: `mare-bioluminescente` }, { start: 195, id: `orizzonte-lunare` }], me = [{ slug: `02-scarlet`, name: `Scarlet Editorial` }, { slug: `03-archivum`, name: `Archivum Works` }, { slug: `04-lunare`, name: `Lunare Studio` }, { slug: `05-yellow-dot`, name: `Yellow Dot` }, { slug: `06-verde-dreams`, name: `Verde Dreams` }, { slug: `07-aqua-studio`, name: `Aqua Studio` }, { slug: `08-nova-objects`, name: `Nova Objects` }, { slug: `09-still-works`, name: `Still Works` }, { slug: `10-chrome`, name: `Chrome Collective` }, { slug: `11-geometrik`, name: `Geometrik` }, { slug: `12-lumen-interiors`, name: `Lumen Interiors` }, { slug: `13-coral-table`, name: `Coral Table` }, { slug: `14-pulse-motel`, name: `Pulse Motel` }, { slug: `15-blue-hour-run`, name: `Blue Hour Run` }, { slug: `16-lumen-bread`, name: `Lumen Bread` }, { slug: `17-cinder-bloom`, name: `Cinder Bloom` }, { slug: `18-after-rain`, name: `After Rain` }, { slug: `19-night-index`, name: `Night Index` }, { slug: `20-prism-forge`, name: `Prism Forge` }, { slug: `21-civic-clay`, name: `Civic Clay` }, { slug: `22-ruby-room`, name: `Ruby Room` }, { slug: `23-nocturne-ink`, name: `Nocturne Ink` }, { slug: `24-wild-petal`, name: `Wild Petal` }, { slug: `25-soft-signal`, name: `Soft Signal` }], he = 650, A = 2e3;
function ge() {
  let [e, t] = (0, y.useState)(0), [n, r] = (0, y.useState)(false), i = (e + 1) % me.length, a = me[e], o = me[i];
  return (0, y.useEffect)(() => {
    me.forEach((e2) => {
      let t2 = new Image();
      t2.src = `social-portfolio-uniform/${e2.slug}.webp`;
    });
  }, []), (0, y.useEffect)(() => {
    if (n) {
      let e3 = window.setTimeout(() => {
        t(i), r(false);
      }, he);
      return () => window.clearTimeout(e3);
    }
    let e2 = window.setTimeout(() => r(true), A);
    return () => window.clearTimeout(e2);
  }, [e, n, i]), (0, x.jsx)(`figure`, { className: `social-portfolio-showcase`, "aria-label": `Portfolio Social Media: ${a.name}`, children: (0, x.jsxs)(`div`, { className: `portfolio-showcase-frame`, children: [(0, x.jsx)(`img`, { className: `portfolio-showcase-current`, src: `social-portfolio-uniform/${a.slug}.webp`, alt: `Progetto Instagram immaginario ${a.name}` }), n && (0, x.jsx)(`img`, { className: `portfolio-showcase-next`, src: `social-portfolio-uniform/${o.slug}.webp`, alt: ``, "aria-hidden": `true` }, o.slug)] }) });
}
function _e(e = /* @__PURE__ */ new Date()) {
  let t = new Intl.DateTimeFormat(`en-GB`, { timeZone: `Europe/Rome`, hour: `2-digit`, minute: `2-digit`, hourCycle: `h23` }).formatToParts(e), n = Number(t.find((e2) => e2.type === `hour`)?.value ?? 0) * 60 + Number(t.find((e2) => e2.type === `minute`)?.value ?? 0), r = [...k].sort((e2, t2) => e2.start - t2.start);
  return [...r].reverse().find((e2) => n >= e2.start)?.id ?? r.at(-1)?.id ?? `mare-nuvole`;
}
function ve({ slug: e, title: t }) {
  let n = e === `social-media`, r = e === `portfolio`, [m, h] = (0, y.useState)(null), [g, _] = (0, y.useState)(true);
  (0, y.useEffect)(() => {
  }, [e]), (0, y.useEffect)(() => {
    let e2 = () => h(_e());
    e2();
    let t2 = window.setInterval(e2, 3e4);
    return () => window.clearInterval(t2);
  }, []);
  let v = r ? null : ae.find((e2) => e2.id === m) ?? null, b2 = (e2) => {
    h(e2), _(false);
  }, te2 = () => {
    h(_e()), _(true);
  };
  return r ? (0, x.jsx)(`main`, { className: `portfolio-page-shell`, children: (0, x.jsx)(O, {}) }) : (0, x.jsxs)(`main`, { className: `${v ? `site-shell has-scene service-page-shell` : `site-shell service-page-shell`}${n ? ` social-media-page-shell` : ``}`, "data-scene": v?.id ?? `original`, children: [v ? (0, x.jsx)(ee, { scene: v }) : (0, x.jsxs)(x.Fragment, { children: [(0, x.jsx)(`div`, { className: `ambient ambient-one`, "aria-hidden": `true` }), (0, x.jsx)(`div`, { className: `ambient ambient-two`, "aria-hidden": `true` })] }), (0, x.jsx)(ie, { scene: v }), (0, x.jsx)(S, { scenes: ae, activeId: m, isAutomatic: g, onSelect: b2, onReset: te2 }), (0, x.jsxs)(`header`, { className: `topbar service-page-header`, children: [(0, x.jsx)(`a`, { className: `wordmark`, href: `./`, children: `Meridian Blue Orca` }), (0, x.jsx)(`a`, { className: `service-page-back`, href: `./`, children: `← Torna alla home` })] }), !n && x.jsxs("section", { className: "service-page-hero", children: [x.jsxs("div", { className: "service-page-heading", children: [x.jsx("p", { className: "eyebrow", children: "Servizio" }), x.jsx("h1", { children: t })] })] }), n && (0, x.jsx)(`section`, { className: `social-portfolio social-portfolio-compact`, "aria-label": `Portfolio Social Media`, children: (0, x.jsx)(ge, {}) })] });
}
var ye = { "siti-web": `Siti web`, "vetrine-digitali": `Vetrine digitali`, "locandine-pubblicitarie-e-loghi": `Locandine pubblicitarie e loghi`, "poster-pubblicitari": `Poster pubblicitari`, "biglietti-da-visita": `Biglietti da visita`, "social-media": `Social Media`, ecommerce: `eCommerce`, "report-essenziale": `Report essenziale`, portfolio: `Portfolio` }, be = window.location.pathname.split(`/`).filter(Boolean), xe = be.lastIndexOf(`servizi`), Se = xe >= 0 ? be[xe + 1] ?? `` : ``, Ce = Object.hasOwn(ye, Se), we = new URL(Ce ? `../../` : `./`, window.location.href), Te = document.createElement(`base`);
Te.href = we.href, document.head.prepend(Te), document.title = Ce ? `${ye[Se]} · Meridian Blue Orca` : `Meridian Blue Orca · Portfolio grafica e social media`;
var Ee = document.getElementById(`root`);
if (!Ee) throw Error(`Static root element missing`);
(0, b.createRoot)(Ee).render((0, x.jsx)(y.StrictMode, { children: Ce ? (0, x.jsx)(ve, { slug: Se, title: ye[Se] }) : (0, x.jsx)(fe, {}) }));
