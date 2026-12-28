import { useRef } from 'react';
import Fogo from '../Fogo.jsx';
import { Logo, irPara } from '../base.jsx';

const Seta = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7" /></svg>;

export default function Fim() {
  const estado = useRef({ fogo: 1, cheia: 0, base: .42 });
  return (
    <footer className="fim">
      <Fogo estado={estado} />
      <div className="fim-creditos">
        <img src="./img/lucas-lobo.svg" width="558" height="131" alt="Lucas Lobo" loading="lazy" />
        {/* São duas setas: no hover a primeira sai por cima e a segunda entra por baixo */}
        <a className="subir" href="#inicio" aria-label="Voltar ao início" onClick={e => irPara(e, 'inicio')}><span><Seta /><Seta /></span></a>
        <img src="./img/mig.webp" width="223" height="78" alt="MiG, Ministério Gilgal" loading="lazy" />
      </div>
      <Logo />
    </footer>
  );
}
