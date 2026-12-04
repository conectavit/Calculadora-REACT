import { useMemo, useState } from 'react';
import PageHeader from './PageHeader';
import StatusBadge from '../components/StatusBadge';
import { IconChevronLeft, IconChevronRight } from '../components/Icons';
import { navigate } from '../router';
import { useStore } from '../store';
import { fmtDate, toISO, today } from '../utils';

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export default function Calendario() {
  const { registros } = useStore();
  const hoje = today();
  const [ref, setRef] = useState({ y: hoje.getFullYear(), m: hoje.getMonth() });
  const [selected, setSelected] = useState(toISO(hoje));

  const porDia = useMemo(() => {
    const map = new Map();
    registros.forEach((r) => {
      if (!map.has(r.vencimento)) map.set(r.vencimento, []);
      map.get(r.vencimento).push(r);
    });
    return map;
  }, [registros]);

  const first = new Date(ref.y, ref.m, 1);
  const daysInMonth = new Date(ref.y, ref.m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first.getDay(); i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(toISO(new Date(ref.y, ref.m, d)));

  const mesTotal = cells.reduce((s, iso) => s + (iso ? porDia.get(iso)?.length || 0 : 0), 0);
  const move = (n) => setRef(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  const lista = (porDia.get(selected) || []).slice().sort((a, b) => a.colaborador.localeCompare(b.colaborador));
  const hojeISO = toISO(hoje);

  return (
    <>
      <PageHeader crumb="SST / Calendário" title="Calendário de vencimentos" subtitle="Visualize quando cada treinamento, ASO e certificação vence." />
      <div className="cal-layout">
        <section className="card">
          <div className="cal-head">
            <button className="icon-btn outlined" onClick={() => move(-1)} aria-label="Mês anterior"><IconChevronLeft size={18} /></button>
            <div>
              <h2>{MESES[ref.m]} de {ref.y}</h2>
              <span className="muted small">{mesTotal} vencimento{mesTotal === 1 ? '' : 's'} no mês</span>
            </div>
            <button className="icon-btn outlined" onClick={() => move(1)} aria-label="Próximo mês"><IconChevronRight size={18} /></button>
            <button className="btn btn-outline btn-sm push-right" onClick={() => { setRef({ y: hoje.getFullYear(), m: hoje.getMonth() }); setSelected(hojeISO); }}>Hoje</button>
          </div>
          <div className="cal-grid">
            {DIAS.map((d) => <div key={d} className="cal-dow">{d}</div>)}
            {cells.map((iso, i) => {
              if (!iso) return <div key={`e${i}`} className="cal-cell empty-cell" />;
              const items = porDia.get(iso) || [];
              const tone = iso < hojeISO ? 'danger' : items.some((r) => r.situacao === 'A vencer') ? 'warn' : 'ok';
              return (
                <button key={iso} className={`cal-cell ${iso === selected ? 'selected' : ''} ${iso === hojeISO ? 'today' : ''}`} onClick={() => setSelected(iso)}>
                  <span className="cal-day">{Number(iso.slice(8))}</span>
                  {items.length > 0 && <span className={`cal-count ${tone}`}>{items.length}</span>}
                </button>
              );
            })}
          </div>
        </section>
        <section className="card">
          <h2 className="card-title">Vencimentos em {fmtDate(selected)}</h2>
          {lista.length === 0 ? (
            <p className="muted">Nenhum vencimento nesta data.</p>
          ) : (
            <ul className="cal-list">
              {lista.map((r) => (
                <li key={r.id}>
                  <button className="link-plain" onClick={() => navigate('ficha', { id: r.colaboradorId, tab: r.tipo })}>
                    <strong>{r.colaborador}</strong>
                  </button>
                  <span className="muted small block">{r.tipo} · {r.descricao}</span>
                  <span className="muted small block">{r.centroCusto}</span>
                  <StatusBadge value={r.situacao} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
