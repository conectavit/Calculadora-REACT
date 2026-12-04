import { useMemo } from 'react';
import StatusBadge from './StatusBadge';
import { IconChart } from './Icons';
import { navigate } from '../router';
import { useStore } from '../store';
import { centroLabel } from '../data/seed';

export function nivel(total) {
  if (total >= 50) return 'Crítico';
  if (total >= 10) return 'Atenção';
  return 'Controlado';
}

export function usePendencias() {
  const { state, registros } = useStore();
  return useMemo(() => {
    const map = new Map(state.centros.map((c) => [c.nome, { centro: c, vencidos: 0, aVencer: 0, colaboradores: new Set() }]));
    registros.forEach((r) => {
      if (r.situacao === 'Em dia') return;
      if (!map.has(r.centroCusto)) map.set(r.centroCusto, { centro: { codigo: '—', nome: r.centroCusto, lideranca: '' }, vencidos: 0, aVencer: 0, colaboradores: new Set() });
      const g = map.get(r.centroCusto);
      if (r.situacao === 'Vencido') g.vencidos++;
      else g.aVencer++;
      g.colaboradores.add(r.colaboradorId);
    });
    return [...map.values()]
      .map((g) => ({ ...g, total: g.vencidos + g.aVencer, colaboradores: g.colaboradores.size }))
      .filter((g) => g.total > 0)
      .sort((a, b) => b.total - a.total);
  }, [state.centros, registros]);
}

export default function PendenciasTable({ limit, detailed = false }) {
  const lista = usePendencias();
  const rows = limit ? lista.slice(0, limit) : lista;
  return (
    <section className="card">
      <div className="card-head">
        <IconChart size={26} className="card-icon" />
        <div>
          <h2>Pendências por centro de custo e liderança</h2>
          <p className="muted">Registros vencidos ou a vencer, agrupados por centro de custo, com o total de pendências e o responsável.</p>
        </div>
        {limit && lista.length > limit && (
          <button className="btn btn-outline btn-sm push-right" onClick={() => navigate('pendencias')}>Ver todas</button>
        )}
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Pos.</th>
              <th>Centro de custo</th>
              <th>Liderança responsável</th>
              {detailed && <th>Vencidos</th>}
              {detailed && <th>A vencer</th>}
              {detailed && <th>Colaboradores</th>}
              <th>Pendências</th>
              <th>Situação</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr><td colSpan={8} className="empty">Nenhuma pendência. Todos os registros estão em dia. 🎉</td></tr>
            )}
            {rows.map((g, i) => (
              <tr key={g.centro.nome}>
                <td className="strong">{i + 1}º</td>
                <td>
                  <button className="link" onClick={() => navigate('registros', { centro: g.centro.nome })}>{centroLabel(g.centro)}</button>
                </td>
                <td>{g.centro.lideranca || '—'}</td>
                {detailed && <td>{g.vencidos}</td>}
                {detailed && <td>{g.aVencer}</td>}
                {detailed && <td>{g.colaboradores}</td>}
                <td className="strong">{g.total}</td>
                <td><StatusBadge value={nivel(g.total)} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
