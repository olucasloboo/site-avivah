import { gsap, useCena, Foto, Pelicula } from '../base.jsx';
import { CAIXA, PECAS } from '../vetores/fogo.js';

// Onde a estampa está dentro da foto da camisa, em fração da largura e da altura
const ESTAMPA = { x: .411, y: .206, l: .291, a: .557 };

/** O lettering encolhe até cair no lugar exato da estampa na camisa. */
export default function FogoNasTendas() {
  const ref = useCena((el, $) => {
    el.classList.add('animada');
    const [foto] = $('.camisa-foto'), [vetor] = $('.camisa-vetor'), [palco] = $('.camisa-palco');
    // As labaredas são as peças laranja que ficam no topo do lettering
    const chamas = $('.camisa-vetor .fil0').filter(p => { const b = p.getBBox(); return b.y + b.height < 7600; });
    chamas.forEach((c, i) => gsap.to(c, { scaleY: 1.09 + (i % 3) * .035, skewX: i % 2 ? 3.5 : -3.5, transformOrigin: '50% 100%', duration: .55 + (i % 4) * .13, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    const perto = () => {
      const L = palco.offsetWidth, H = palco.offsetHeight, W = el.offsetWidth, V = el.offsetHeight, alto = W < V;
      const s = Math.min(V * (alto ? .5 : .74) / (H * ESTAMPA.a), W * .78 / (L * ESTAMPA.l));
      return { s, x: W / 2 - palco.offsetLeft - s * L * (ESTAMPA.x + ESTAMPA.l / 2), y: V * (alto ? .4 : .5) - palco.offsetTop - s * H * (ESTAMPA.y + ESTAMPA.a / 2) };
    };
    // Na tela em pé, a foto desliza para a estampa ficar no centro
    const longe = () => (el.offsetWidth < el.offsetHeight ? palco.offsetWidth * (.5 - ESTAMPA.x - ESTAMPA.l / 2) : 0);
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, pin: true, scrub: .5, start: 'top top', end: () => `+=${innerHeight * 2.4}`, invalidateOnRefresh: true } })
      .fromTo(palco, { x: () => perto().x, y: () => perto().y, scale: () => perto().s, transformOrigin: '0 0' }, { x: longe, y: 0, scale: 1, duration: .6, ease: 'power2.inOut' }, .2)
      .to($('.camisa-texto'), { autoAlpha: 0, duration: .08 }, .18)
      .fromTo(foto, { autoAlpha: 0 }, { autoAlpha: 1, duration: .16 }, .42)
      .to($('.camisa-vetor .fil1'), { fill: '#6E1A18', duration: .12 }, .42)
      .to(vetor, { autoAlpha: 0, duration: .1 }, .55)
      .set({}, {}, 1);
    return () => el.classList.remove('animada');
  });
  return (
    <section className="camisa" id="camisa" ref={ref} aria-labelledby="t-camisa">
      <Pelicula />
      <div className="camisa-palco">
        <Foto className="camisa-foto" id="camisa" larguras={[2400, 1200]} l={6000} a={4000} tamanhos="(max-aspect-ratio: 3/2) 150vh, 100vw" alt="Jovem de costas com a camisa branca Fogo nas Tendas, em laranja e vinho." />
        <svg className="camisa-vetor" viewBox={CAIXA} aria-hidden="true" style={{ left: `${ESTAMPA.x * 100}%`, top: `${ESTAMPA.y * 100}%`, width: `${ESTAMPA.l * 100}%` }}>
          {PECAS.map(([c, d], i) => <path key={i} className={c} d={d} />)}
        </svg>
      </div>
      <div className="camisa-texto"><h2 id="t-camisa">Fogo nas Tendas</h2><p>A frase do tema virou lettering para vestir. As chamas saem das letras, e a tenda se arma dentro da palavra.</p></div>
    </section>
  );
}
