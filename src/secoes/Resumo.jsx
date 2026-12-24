import { gsap, useCena, SplitText } from '../base.jsx';
import { RESUMO } from '../dados.js';

export default function Resumo() {
  const ref = useCena((el, $) => {
    const { words } = SplitText.create($('p'), { type: 'words' });
    gsap.fromTo(words, { opacity: .16 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 55%', end: 'bottom 85%', scrub: true } });
  });
  return <section className="resumo" ref={ref} aria-label="O projeto"><p>{RESUMO}</p></section>;
}
