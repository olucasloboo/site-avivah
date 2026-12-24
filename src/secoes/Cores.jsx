import { useState } from 'react';
import { Logo } from '../base.jsx';
import { CORES } from '../dados.js';

export default function Cores() {
  const [copiada, setCopiada] = useState(null);
  const copiar = async hex => {
    try { await navigator.clipboard.writeText(hex); setCopiada(hex); setTimeout(() => setCopiada(c => (c === hex ? null : c)), 1600); } catch { /* sem permissão para copiar */ }
  };
  return (
    <section className="cores" id="cores" aria-labelledby="t-cores">
      <h2 id="t-cores" className="so-leitor">Cores</h2>
      {CORES.map(c => (
        <button type="button" className="cor" key={c.hex} style={{ background: c.hex, color: c.texto }} onClick={() => copiar(c.hex)} aria-label={`${c.nome}, ${c.hex}. ${c.nota} Copiar código`}>
          <Logo style={{ fill: c.logo }} aria-hidden="true" />
          <span className="cor-dados"><span className="cor-nome">{c.nome}</span><span className="cor-hex" aria-live="polite">{copiada === c.hex ? 'Copiado' : c.hex}</span><span className="cor-nota">{c.nota}</span></span>
        </button>
      ))}
    </section>
  );
}
