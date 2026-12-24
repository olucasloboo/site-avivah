import { gsap, useCena } from '../base.jsx';
import { FONTES } from '../dados.js';

/** Os nomes engrossam conforme a página rola: as duas fontes são variáveis. */
export default function Fontes() {
  const ref = useCena((el, $) => {
    $('.fonte-nome').forEach(n => gsap.fromTo(n, { fontWeight: 200 }, { fontWeight: 700, ease: 'none', scrollTrigger: { trigger: n, start: 'top 95%', end: 'top 20%', scrub: .4 } }));
  });
  return (
    <section className="fontes" id="fontes" aria-labelledby="t-fontes" ref={ref}>
      <h2 id="t-fontes" className="so-leitor">Fontes da identidade</h2>
      {FONTES.map(f => (
        <article className={`fonte fonte-${f.id}`} key={f.id}>
          <div><h3 className="fonte-nome">{f.nome}</h3><p className="fonte-nota">{f.nota}</p></div>
          <p className="fonte-frase">{f.frase}</p>
          <p className="fonte-letras" aria-hidden="true">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 ãçéíôú &amp;?!</p>
        </article>
      ))}
    </section>
  );
}
