import PageHeader from './PageHeader';
import PendenciasTable, { nivel, usePendencias } from '../components/PendenciasTable';
import { navigate } from '../router';
import { centroLabel } from '../data/seed';

export default function Pendencias() {
  const lista = usePendencias();
  const max = Math.max(1, ...lista.map((g) => g.total));
  const total = lista.reduce((s, g) => s + g.total, 0);
  const criticos = lista.filter((g) => nivel(g.total) === 'Crítico').length;
  return (
    <>
      <PageHeader crumb="SST / Pendências" title="Pendências por área" subtitle="Ranking de centros de custo com registros vencidos ou a vencer nos próximos 30 dias." />
      <div className="summary-row">
        <div className="mini-stat"><span>Total de pendências</span><strong>{total}</strong></div>
        <div className="mini-stat"><span>Áreas com pendência</span><strong>{lista.length}</strong></div>
        <div className="mini-stat danger"><span>Áreas críticas</span><strong>{criticos}</strong></div>
      </div>
      <section className="card">
        <h2 className="card-title">Distribuição de pendências</h2>
        <div className="bars">
          {lista.map((g) => (
            <button key={g.centro.nome} className="bar-row" onClick={() => navigate('registros', { centro: g.centro.nome })}>
              <span className="bar-label">{centroLabel(g.centro)}</span>
              <span className="bar-track">
                <span className="bar-seg danger" style={{ width: `${(g.vencidos / max) * 100}%` }} title={`${g.vencidos} vencidos`} />
                <span className="bar-seg warn" style={{ width: `${(g.aVencer / max) * 100}%` }} title={`${g.aVencer} a vencer`} />
              </span>
              <span className="bar-value">{g.total}</span>
            </button>
          ))}
        </div>
        <div className="legend">
          <span><i className="lg danger" /> Vencidos</span>
          <span><i className="lg warn" /> A vencer em 30 dias</span>
        </div>
      </section>
      <PendenciasTable detailed />
    </>
  );
}
