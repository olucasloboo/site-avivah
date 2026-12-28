import { useEffect, useRef, useState } from 'react';
import { gsap, useCena, Foto, travar } from '../base.jsx';

function Grande({ foto, fechar }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); travar(true); return () => travar(false); }, []);
  return (
    <dialog className="grande" ref={ref} aria-label={foto.alt} data-lenis-prevent onClose={fechar} onClick={() => ref.current.close()}>
      <Foto {...foto} tamanhos="100vw" /><button type="button">Fechar</button>
    </dialog>
  );
}
/** Uma peça que abre em tamanho grande ao clicar. */
export function Peca({ foto, className = '', tamanhos }) {
  const [aberta, setAberta] = useState(false);
  return (
    <>
      <button type="button" className={`peca ${className}`} aria-haspopup="dialog" aria-label={`Ampliar: ${foto.alt}`} onClick={() => setAberta(true)}><Foto {...foto} tamanhos={tamanhos} fetchPriority="low" /></button>
      {aberta && <Grande foto={foto} fechar={() => setAberta(false)} />}
    </>
  );
}
/** Seção de um post: a foto aparece primeiro e a moldura cresce em volta dela. */
export default function Post({ id, nome, texto, fundo, cor, alt, inverte }) {
  const ref = useCena((el, $) => {
    gsap.fromTo($('.peca img'), { clipPath: 'inset(24% 16% 24% 16% round 60px)', scale: 1.12 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1, ease: 'none', scrollTrigger: { trigger: $('.peca')[0], start: 'top 90%', end: 'top 55%', scrub: .4 } });
  });
  return (
    <section className={`post ${inverte ? 'inverte' : ''}`} ref={ref} style={{ background: fundo, color: cor }} aria-label={nome}>
      <Peca foto={{ id, alt }} tamanhos="(max-width: 800px) 90vw, 70vh" />
      <div className="post-texto"><h2>{nome}</h2><p>{texto}</p></div>
    </section>
  );
}
