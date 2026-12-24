import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/sora/wght.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import './estilo.css';
import App from './App.jsx';

function Site() {
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    // As quebras de linha dependem das fontes, então elas vêm antes
    const letras = Promise.all([document.fonts.load('400 40px "Sora Variable"', 'Ação'), document.fonts.load('italic 400 40px "Fraunces Variable"', 'Ação')]);
    Promise.race([letras, new Promise(r => setTimeout(r, 1800))]).catch(() => {}).then(() => setPronto(true));
  }, []);
  return pronto ? <App /> : null;
}
createRoot(document.getElementById('root')).render(<Site />);
