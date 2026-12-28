import { useEffect } from 'react';
import { useRolagemSuave, ScrollTrigger } from './base.jsx';
import Abertura from './secoes/Abertura.jsx';
import Conceito from './secoes/Conceito.jsx';
import Resumo from './secoes/Resumo.jsx';
import Cores from './secoes/Cores.jsx';
import Fontes from './secoes/Fontes.jsx';
import FogoNasTendas from './secoes/FogoNasTendas.jsx';
import Cultos from './secoes/Cultos.jsx';
import AltoLugar from './secoes/AltoLugar.jsx';
import Virada from './secoes/Virada.jsx';
import Arquivos from './secoes/Arquivos.jsx';
import Fim from './secoes/Fim.jsx';

export default function App() {
  useRolagemSuave();
  useEffect(() => {
    const r = () => ScrollTrigger.refresh();
    r(); addEventListener('load', r);
    return () => removeEventListener('load', r);
  }, []);
  return (
    <>
      <main>
        <Abertura /><Conceito /><Resumo /><Cores /><Fontes /><FogoNasTendas /><Cultos /><AltoLugar /><Virada /><Arquivos />
      </main>
      <Fim />
    </>
  );
}
