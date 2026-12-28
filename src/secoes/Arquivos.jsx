import { PASTA_DRIVE } from '../dados.js';

export default function Arquivos() {
  return (
    <section className="arquivos" id="arquivos" aria-labelledby="t-arquivos">
      <h2 id="t-arquivos">Baixe todos os arquivos</h2>
      <a className="abrir-pasta" href={PASTA_DRIVE} target="_blank" rel="noopener">Abrir a pasta no Drive</a>
    </section>
  );
}
