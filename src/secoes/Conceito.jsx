import { useEffect, useRef } from 'react';
import { gsap, useCena } from '../base.jsx';
import { A, LETRAS, LOGO, CONTORNO, CHAMA, PORTA } from '../logo.js';
import { PASSOS } from '../dados.js';

/** O contorno do A sobe, o fogo se acende dentro dele e a letra aparece. */
export default function Conceito() {
  const svg = useRef(null), camera = useRef({ t: 0 });
  const enquadrar = () => {
    const s = svg.current; if (!s) return;
    const asp = s.clientWidth / s.clientHeight, alto = asp < 1, m = (a, b) => a + (b - a) * camera.current.t;
    // De perto, só o A. De longe, o nome inteiro.
    const hPerto = alto ? Math.max(4500 / .42, 4862 / .78 / asp) : 4500 / .66, hLonge = Math.max(LOGO.l / (alto ? .88 : .82) / asp, LOGO.a / .6);
    const h = m(hPerto, hLonge), px = m(alto ? .5 : .71, .5), py = m(alto ? .36 : .52, .5);
    const cx = m(4902, LOGO.x + LOGO.l / 2), cy = m(6300, LOGO.y + LOGO.a / 2);
    s.setAttribute('viewBox', `${cx - h * asp * px} ${cy - h * py} ${h * asp} ${h}`);
  };
  useEffect(() => {
    if (!svg.current.closest('.animada')) camera.current.t = 1;
    enquadrar();
    const ro = new ResizeObserver(enquadrar); ro.observe(svg.current);
    return () => ro.disconnect();
  }, []);
  const ref = useCena((el, $) => {
    el.classList.add('animada');
    camera.current.t = 0; enquadrar();
    const passo = $('.passo'), [contorno] = $('.c-contorno');
    gsap.set($('.c-a'), { autoAlpha: 0 });
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, pin: true, scrub: .5, start: 'top top', end: () => `+=${innerHeight * 3.6}` } })
      .fromTo(contorno, { scaleY: 0, scaleX: 1.25, svgOrigin: '4902 8331' }, { scaleY: 1, scaleX: 1, duration: .16, ease: 'back.out(1.3)' }, 0)
      .fromTo(passo[0], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .07 }, .04)
      .to(passo[0], { autoAlpha: 0, y: -40, duration: .05 }, .25)
      .fromTo($('.c-chama'), { scaleY: 0, scaleX: .5, svgOrigin: '4270 8480' }, { scaleY: 1, scaleX: 1, duration: .18, ease: 'power2.out' }, .27)
      .fromTo(passo[1], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .07 }, .3)
      .to(passo[1], { autoAlpha: 0, y: -40, duration: .05 }, .5)
      .fromTo($('.c-porta'), { scaleY: 0, svgOrigin: '5300 8620' }, { scaleY: 1, duration: .1, ease: 'power2.out' }, .52)
      .set($('.c-a'), { autoAlpha: 1 }, .62)
      .set($('.c-partes'), { autoAlpha: 0 }, .621)
      .fromTo(passo[2], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .07 }, .54)
      .to(passo[2], { autoAlpha: 0, y: -40, duration: .05 }, .72)
      .to(camera.current, { t: 1, duration: .2, ease: 'power2.inOut', onUpdate: enquadrar }, .73)
      .fromTo($('.c-resto'), { y: 15000 }, { y: 0, duration: .15, stagger: .018, ease: 'power3.out' }, .76)
      .set({}, {}, 1.05);
    return () => { el.classList.remove('animada'); camera.current.t = 1; enquadrar(); };
  });
  return (
    <section className="conceito" id="conceito" ref={ref} aria-label="Conceito">
      <svg ref={svg} role="img" aria-label="Logo Avivah: a letra A com uma chama dentro">
        <g className="c-partes">
          <path className="c-contorno" d={CONTORNO} /><path className="c-chama" d={CHAMA} /><path className="c-porta" d={PORTA} />
        </g>
        <path className="c-a" d={A} />
        {LETRAS.slice(1).map((d, i) => <path className="c-resto" key={i} d={d} />)}
      </svg>
      <div className="passos">{PASSOS.map(([t, p]) => <div className="passo" key={t}><h2>{t}</h2><p>{p}</p></div>)}</div>
    </section>
  );
}
