import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { LETRAS, LOGO } from './logo.js';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });
export { gsap, ScrollTrigger, SplitText };

// Quem desliga as animações no sistema recebe a versão parada, mas pode ligar o movimento pelo botão do site
const escolha = () => { try { return localStorage.getItem('avivah-movimento'); } catch { return null; } };
export const pediuCalma = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ANIMA = !pediuCalma || escolha() === '1';
export const trocarMovimento = () => { try { localStorage.setItem('avivah-movimento', ANIMA ? '0' : '1'); } catch { /* sem armazenamento */ } location.reload(); };

let lenis;
export function useRolagemSuave() {
  useLayoutEffect(() => {
    if (!ANIMA) return;
    lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    const passo = t => lenis.raf(t * 1000);
    gsap.ticker.add(passo);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(passo); lenis.destroy(); lenis = null; };
  }, []);
}
export const travar = sim => { sim ? lenis?.stop() : lenis?.start(); document.body.style.overflow = sim ? 'hidden' : ''; };
export function irPara(e, id) {
  const alvo = document.getElementById(id);
  if (!alvo) return;
  e.preventDefault();
  const caixa = alvo.parentElement.classList.contains('pin-spacer') ? alvo.parentElement : alvo;
  const y = caixa.getBoundingClientRect().top + scrollY;
  lenis ? lenis.scrollTo(y, { duration: 1.6, force: true }) : scrollTo(0, y);
  alvo.setAttribute('tabindex', '-1');
  alvo.focus({ preventScroll: true });
}

/** Animações presas ao próprio componente. Não rodam na versão parada. */
export function useCena(fn) {
  const ref = useRef(null);
  useGSAP(() => {
    if (ANIMA) return fn(ref.current, gsap.utils.selector(ref.current));
  }, { scope: ref });
  return ref;
}

export const Foto = ({ id, larguras = [1080, 640], l = 1080, a = 1350, alt = '', tamanhos = '100vw', ...r }) => (
  <img src={`./img/${id}-${larguras[0]}.webp`} srcSet={larguras.map(w => `./img/${id}-${w}.webp ${w}w`).join(', ')} sizes={tamanhos}
    width={l} height={a} alt={alt} decoding="async" draggable="false" {...r} />
);

export const Logo = ({ className = '', ...r }) => (
  <svg className={`logo ${className}`} viewBox={`${LOGO.x} ${LOGO.y} ${LOGO.l} ${LOGO.a}`} role="img" aria-label="Avivah" {...r}>
    {LETRAS.map((d, i) => <path key={i} d={d} />)}
  </svg>
);

/** Vazamento de luz e grão, os mesmos dos PSDs. */
export const Pelicula = () => <div className="pelicula" aria-hidden="true" />;
