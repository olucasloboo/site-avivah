import { useEffect, useRef, useState } from 'react';
import { ANIMA } from '../base.jsx';
import { Peca } from './Post.jsx';
import { VIRADA } from '../dados.js';

export default function Virada() {
  const video = useRef(null), [mudo, setMudo] = useState(true);
  useEffect(() => {
    if (!ANIMA) return;
    const v = video.current;
    // A contagem começa do 10 quando o vídeo entra na tela
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
    }, { threshold: .45 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const som = () => { const v = video.current; v.muted = !mudo; if (mudo) v.currentTime = 0; v.play().catch(() => {}); setMudo(!mudo); };
  return (
    <section className="virada" id="virada" aria-labelledby="t-virada">
      <div className="virada-topo"><h2 id="t-virada">De 2026 para 2027</h2><p>A contagem regressiva conduz os últimos dez segundos do ano e termina com Avivah na tela. As artes chamam a igreja para a noite do dia 31.</p></div>
      <div className="contagem">
        <video ref={video} src="./video/contagem.mp4" poster="./img/contagem.webp" width="1280" height="720" muted loop playsInline preload="metadata" aria-label="Contagem regressiva de 10 a 1 e a mensagem de feliz ano novo" />
        <button type="button" onClick={som}>{mudo ? 'Ouvir com som' : 'Tirar o som'}</button>
      </div>
      <div className="formatos">{VIRADA.map(({ m, nome, ...v }) => <div key={v.id} className={v.id} style={{ '--r': v.l / v.a }}><Peca foto={{ ...v, larguras: m }} tamanhos="(max-width: 800px) 90vw, 56vw" /><p>{nome}</p></div>)}</div>
    </section>
  );
}
