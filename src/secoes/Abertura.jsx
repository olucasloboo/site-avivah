import { useEffect, useRef } from 'react';
import { gsap, useCena, ANIMA, ligarMovimento } from '../base.jsx';
import Fogo from '../Fogo.jsx';
import { LETRAS, LOGO, DENTRO } from '../logo.js';
import { VERSICULO } from '../dados.js';

export default function Abertura() {
  const estado = useRef({ fogo: 0, cheia: 0, base: .4 }), camera = useRef({ t: 0 }), svg = useRef(null);

  // A câmera é o viewBox do SVG: o logo continua nítido mesmo com a tela inteira dentro da chama
  const enquadrar = () => {
    const s = svg.current; if (!s) return;
    const L = s.clientWidth, H = s.clientHeight, asp = L / H, alto = asp < 1;
    const l0 = LOGO.l / (alto ? .9 : .92), h0 = l0 / asp, pe = alto ? .13 : .075;
    const x0 = LOGO.x - (l0 - LOGO.l) / 2, y0 = LOGO.y + LOGO.a + h0 * pe - h0;
    const h1 = 2 * DENTRO.r * .9 / Math.hypot(1, asp);
    const h = h0 * (h1 / h0) ** camera.current.t, k = (h0 - h) / (h0 - h1);
    const x1 = DENTRO.x - h1 * asp / 2, y1 = DENTRO.y - h1 / 2;
    s.setAttribute('viewBox', `${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k} ${h * asp} ${h}`);
    estado.current.base = pe + LOGO.a / h0;
    // Onde a chama da letra A está na tela: é dela que o fogo sai
    const y = y0 + (y1 - y0) * k;
    estado.current.foco = [(DENTRO.x - 200 - (x0 + (x1 - x0) * k)) / (h * asp), 1 - (DENTRO.y - y) / h];
    estado.current.chama = 1250 / h;
  };
  useEffect(() => {
    enquadrar();
    const ro = new ResizeObserver(enquadrar); ro.observe(svg.current);
    return () => ro.disconnect();
  }, []);

  const ref = useCena((el, $) => {
    el.classList.add('animada');
    gsap.from($('.abertura-logo path'), { y: 5200, duration: 1.5, stagger: .07, ease: 'expo.out', delay: .15 });
    gsap.from($('.comeco, .abertura-fonte'), { autoAlpha: 0, duration: 1.4, delay: 1 });
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, pin: true, scrub: .5, start: 'top top', end: () => `+=${innerHeight * 3.4}` } })
      .to(estado.current, { fogo: 1, duration: .5 }, .03)
      .to($('.comeco-caixa'), { autoAlpha: 0, y: -40, duration: .12 }, .16)
      .fromTo($('.resto'), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .13 }, .33)
      .to($('.versiculo'), { autoAlpha: 0, duration: .08 }, .63)
      .to(camera.current, { t: 1, duration: .33, ease: 'power1.in', onUpdate: enquadrar }, .62)
      .to(estado.current, { cheia: 1, duration: .1 }, .9);
    return () => { el.classList.remove('animada'); Object.assign(estado.current, { fogo: 0, cheia: 0 }); camera.current.t = 0; enquadrar(); };
  });

  return (
    <section className="abertura" id="inicio" ref={ref}>
      <h1 className="so-leitor">Avivah, tema de 2027 do Ministério Gilgal</h1>
      <Fogo estado={estado} />
      <blockquote className="versiculo">
        <p><span className="comeco-caixa"><span className="comeco">{VERSICULO.comeco}</span></span> <span className="resto">{VERSICULO.resto}</span></p>
        <cite className="abertura-fonte">{VERSICULO.fonte}</cite>
      </blockquote>
      <svg className="abertura-logo" ref={svg} preserveAspectRatio="none" aria-hidden="true">{LETRAS.map((d, i) => <path key={i} d={d} />)}</svg>
      {!ANIMA && <button type="button" className="mover" onClick={ligarMovimento}>Ver com animações</button>}
    </section>
  );
}
