import { useRef } from 'react';
import Ceu from '../Ceu.jsx';
import { Logo, irPara, ANIMA, pediuCalma, trocarMovimento } from '../base.jsx';
import { INSTAGRAM } from '../dados.js';

export default function Fim() {
  const estado = useRef({ noite: 1, cheia: 0, base: .42 });
  return (
    <footer className="fim">
      <Ceu estado={estado} />
      <div className="fim-creditos">
        <p>Identidade e peças por <a href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noopener">Lucas Lobo</a></p>
        <img src="./img/mig.webp" width="223" height="78" alt="MiG, Ministério Gilgal" loading="lazy" />
        <a href="#inicio" onClick={e => irPara(e, 'inicio')}>Ver de novo</a>
        {pediuCalma && <button type="button" className="ligacao" onClick={trocarMovimento}>{ANIMA ? 'Desligar animações' : 'Ver com animações'}</button>}
      </div>
      <Logo />
    </footer>
  );
}
