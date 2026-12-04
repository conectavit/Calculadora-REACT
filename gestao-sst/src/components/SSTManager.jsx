import { useMemo, useState } from 'react';
import RecordsTable from './RecordsTable';
import Pagination from './Pagination';
import { IconCalendar, IconDownload, IconLayers, IconSearch, IconX } from './Icons';
import { useStore } from '../store';
import { downloadCSV, fmtDate, normalize, TIPOS } from '../utils';

const ORDEM = { Vencido: 0, 'A vencer': 1, 'Em dia': 2 };

export function useFilteredRecords(filters) {
  const { registros } = useStore();
  return useMemo(() => {
    const q = normalize(filters.q);
    return registros
      .filter((r) => {
        if (filters.centro && r.centroCusto !== filters.centro) return false;
        if (filters.tipo && r.tipo !== filters.tipo) return false;
        if (filters.situacao && r.situacao !== filters.situacao) return false;
        if (filters.de && r.vencimento < filters.de) return false;
        if (filters.ate && r.vencimento > filters.ate) return false;
        if (q && !(normalize(r.colaborador).includes(q) || r.matricula.includes(q) || normalize(r.centroCusto).includes(q) || normalize(r.descricao).includes(q))) return false;
        return true;
      })
      .sort((a, b) => {
        const s = ORDEM[a.situacao] - ORDEM[b.situacao];
        if (s !== 0) return s;
        return a.situacao === 'Em dia' ? a.colaborador.localeCompare(b.colaborador) : a.vencimento.localeCompare(b.vencimento);
      });
  }, [registros, filters]);
}

const EMPTY = { centro: '', tipo: '', situacao: '', de: '', ate: '', q: '' };

export default function SSTManager({ initial = {}, pageSize = 10, title = 'Gestão completa de SST', subtitle = 'Consulte e gerencie todos os registros de SST com filtros avançados.', showExport = false }) {
  const { state } = useStore();
  const start = { ...EMPTY, ...initial };
  const [draft, setDraft] = useState(start);
  const [filters, setFilters] = useState(start);
  const [page, setPage] = useState(1);
  const rows = useFilteredRecords(filters);
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, totalPages);
  const visible = rows.slice((current - 1) * pageSize, current * pageSize);

  const apply = (e) => {
    e?.preventDefault();
    setFilters(draft);
    setPage(1);
  };
  const clear = () => {
    setDraft(EMPTY);
    setFilters(EMPTY);
    setPage(1);
  };
  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));
  const active = Object.values(filters).some(Boolean);

  const exportar = () =>
    downloadCSV('registros-sst.csv', [
      ['Colaborador', 'Matrícula', 'Centro de custo', 'Tipo', 'Descrição', 'Realização', 'Vencimento', 'Situação'],
      ...rows.map((r) => [r.colaborador, r.matricula, r.centroCusto, r.tipo, r.descricao, fmtDate(r.dataRealizacao), fmtDate(r.vencimento), r.situacao]),
    ]);

  return (
    <section className="card">
      <div className="card-head">
        <IconLayers size={26} className="card-icon" />
        <div>
          <h2>{title}</h2>
          <p className="muted">{subtitle}</p>
        </div>
        {showExport && (
          <button className="btn btn-outline btn-sm push-right" onClick={exportar}>
            <IconDownload size={16} /> Exportar CSV
          </button>
        )}
      </div>

      <form className="filters" onSubmit={apply}>
        <label className="field">
          <span>Centro de custo</span>
          <select value={draft.centro} onChange={set('centro')}>
            <option value="">Todos</option>
            {state.centros.map((c) => <option key={c.nome} value={c.nome}>{c.nome}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Tipo de controle</span>
          <select value={draft.tipo} onChange={set('tipo')}>
            <option value="">Todos</option>
            {TIPOS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Situação</span>
          <select value={draft.situacao} onChange={set('situacao')}>
            <option value="">Todos</option>
            <option>Vencido</option>
            <option>A vencer</option>
            <option>Em dia</option>
          </select>
        </label>
        <div className="field field-date">
          <span>Vencimento</span>
          <div className="date-range">
            <IconCalendar size={16} />
            <input type="date" value={draft.de} onChange={set('de')} aria-label="Vencimento de" />
            <span className="muted small">até</span>
            <input type="date" value={draft.ate} onChange={set('ate')} aria-label="Vencimento até" />
          </div>
        </div>
        <div className="filter-actions">
          <button type="submit" className="btn btn-primary">
            <IconSearch size={17} /> Aplicar filtros
          </button>
        </div>
      </form>
      {active && (
        <div className="active-filters">
          {filters.q && <span className="chip">Busca: “{filters.q}”</span>}
          {filters.centro && <span className="chip">{filters.centro}</span>}
          {filters.tipo && <span className="chip">{filters.tipo}</span>}
          {filters.situacao && <span className="chip">{filters.situacao}</span>}
          {(filters.de || filters.ate) && <span className="chip">Vencimento {filters.de ? fmtDate(filters.de) : '…'} – {filters.ate ? fmtDate(filters.ate) : '…'}</span>}
          <button className="link-btn" onClick={clear}><IconX size={14} /> Limpar filtros</button>
        </div>
      )}

      <RecordsTable rows={visible} />
      <Pagination page={current} pageSize={pageSize} total={rows.length} onChange={setPage} />
    </section>
  );
}
