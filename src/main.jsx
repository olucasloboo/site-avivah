import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/epilogue/wght.css';
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import './estilo.css';
import App from './App.jsx';
import { ANIMA } from './base.jsx';

// A tela de carregamento está no index.html, para aparecer antes do JavaScript.
// As quebras de linha dependem das fontes, então elas vêm antes do site.
const espera = ms => new Promise(r => setTimeout(r, ms));
const foto = src => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = src; });

function carregar(tela) {
  const itens = [
    ...['400 40px "Epilogue Variable"', '400 40px "Fraunces Variable"', 'italic 400 40px "Fraunces Variable"'].map(f => document.fonts.load(f, 'Ação')),
    foto('./img/luz-1400.webp'), foto('./img/grao.webp'),
  ];
  const tudo = Promise.allSettled(itens);
  // Espera o logo terminar de se formar, com uma pausa curta para ser visto, e nunca prende quem tem internet lenta
  const logo = Promise.allSettled((tela?.getAnimations({ subtree: true }) ?? []).map(a => a.finished)).then(() => espera(ANIMA ? 350 : 0));
  return Promise.race([Promise.all([tudo, logo]), espera(5000)]);
}

function Site() {
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    const tela = document.getElementById('carregando');
    carregar(tela).then(() => {
      setPronto(true);
      tela?.classList.add('saindo');
      setTimeout(() => tela?.remove(), ANIMA ? 900 : 0);
    });
  }, []);
  return pronto ? <App /> : null;
}
createRoot(document.getElementById('root')).render(<Site />);
