import { useEffect, useState } from 'react';
import { irPara } from '../base.jsx';

const LINKS = [['conceito', 'Conceito'], ['cores', 'Cores'], ['fontes', 'Fontes'], ['camisa', 'Camisa'], ['cultos', 'Cultos'], ['virada', 'Virada']];

/** O menu some quando a pessoa desce e volta quando ela sobe. */
export default function Topo() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    let antes = scrollY;
    const ver = () => {
      const y = scrollY;
      if (Math.abs(y - antes) < 6) return;
      setVisivel(y < antes && y > innerHeight * .5); antes = y;
    };
    addEventListener('scroll', ver, { passive: true });
    return () => removeEventListener('scroll', ver);
  }, []);
  return (
    <nav className={`topo ${visivel ? 'visivel' : ''}`} aria-label="Partes da apresentação" onFocus={() => setVisivel(true)}>
      {LINKS.map(([id, t]) => <a key={id} href={`#${id}`} onClick={e => irPara(e, id)}>{t}</a>)}
    </nav>
  );
}
