import { gsap, useCena, Foto, Pelicula } from '../base.jsx';
import Post from './Post.jsx';
import { CAIXA, PECAS } from '../vetores/alto.js';

/** A rolagem sobe a montanha, da neblina até a luz no topo. */
export default function AltoLugar() {
  const ref = useCena((el, $) => {
    el.classList.add('animada');
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, pin: true, scrub: .5, start: 'top top', end: () => `+=${innerHeight * 2.2}` } })
      .fromTo($('.alto-foto'), { scale: 2.1, yPercent: -52 }, { scale: 2.1, yPercent: 38, duration: .55, ease: 'sine.inOut' }, 0)
      .to($('.alto-foto'), { scale: 1, yPercent: 0, duration: .3, ease: 'power2.inOut' }, .55)
      .fromTo($('.alto-logo'), { clipPath: 'inset(100% 0% 0% 0%)', y: 60 }, { clipPath: 'inset(-5% 0% -5% 0%)', y: 0, duration: .22, ease: 'power2.out' }, .64)
      .set({}, {}, 1);
    return () => el.classList.remove('animada');
  });
  return (
    <>
      <section className="alto" id="alto-lugar" ref={ref} aria-label="Alto Lugar">
        <Foto className="alto-foto" id="montanha" larguras={[1918, 1000]} l={1918} a={1080} tamanhos="(max-aspect-ratio: 16/9) 178vh, 100vw" fetchPriority="low" />
        <Pelicula />
        <svg className="alto-logo" viewBox={CAIXA} role="img" aria-label="Logo Alto Lugar, com o A em forma de montanha">{PECAS.map(([, d], i) => <path key={i} d={d} />)}</svg>
      </section>
      <Post id="alto-lugar" nome="Alto Lugar" fundo="#2B0905" cor="#F9E6CD"
        texto="Outro culto da casa, com assinatura própria. O A vira montanha e o R desce a encosta. A luz e o grão mantêm a peça na mesma família do Avivah."
        alt="Post do culto Alto Lugar: montanha ao amanhecer com uma luz no topo e o logo em creme." />
    </>
  );
}
