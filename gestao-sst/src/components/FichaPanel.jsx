import { useMemo, useState } from 'react';
import RecordsTable from './RecordsTable';
import RecordModal from './RecordModal';
import Carteirinha from './Carteirinha';
import StatusBadge from './StatusBadge';
import { IconBadge, IconCap, IconCheck, IconClipboard, IconHistory, IconIdCard, IconPlus, IconPrinter, IconUser, IconX } from './Icons';
import { useStore } from '../store';
import { fmtDateTime } from '../utils';

export const TABS = [
  { key: 'Treinamento', label: 'Treinamentos', icon: IconCap },
  { key: 'ASO', label: 'ASO', icon: IconClipboard },
  { key: 'Certificação', label: 'Certificações', icon: IconBadge },
  { key: 'Historico', label: 'Histórico', icon: IconHistory },
];

function Check({ ok, title }) {
  return ok ? (
    <span className="check ok" title={title}><IconCheck size={14} /></span>
  ) : (
    <span className="check no" title={title}><IconX size={14} /></span>
  );
}

export default function FichaPanel({ colaborador, tab, onTab, compact = false, header }) {
  const { state, registros } = useStore();
  const [adding, setAdding] = useState(false);
  const [carteirinha, setCarteirinha] = useState(false);
  const [localTab, setLocalTab] = useState('Treinamento');
  const activeTab = tab || localTab;
  const changeTab = onTab || setLocalTab;

  const meus = useMemo(() => registros.filter((r) => r.colaboradorId === colaborador.id), [registros, colaborador.id]);
  const porTipo = (t) => meus.filter((r) => r.tipo === t).sort((a, b) => b.dataRealizacao.localeCompare(a.dataRealizacao));
  const treinamentos = porTipo('Treinamento');
  const asos = porTipo('ASO');
  const certs = porTipo('Certificação');
  const historico = state.historico.filter((h) => h.colaboradorId === colaborador.id);
  const pendentes = meus.filter((r) => r.situacao !== 'Em dia').length;

  return (
    <section className="card ficha print-area">
      <div className="card-head">
        <IconUser size={26} className="card-icon" />
        <div>
          <h2>Ficha individual</h2>
          {header}
        </div>
        {!compact && (
          <div className="head-actions push-right no-print">
            <button className="btn btn-primary btn-sm" onClick={() => setAdding(true)}><IconPlus size={16} /> Adicionar registro</button>
            <button className="btn btn-outline btn-sm" onClick={() => window.print()}><IconPrinter size={16} /> Imprimir ficha</button>
            <button className="btn btn-outline btn-sm" onClick={() => setCarteirinha(true)}><IconIdCard size={16} /> Gerar carteirinha</button>
          </div>
        )}
      </div>

      <div className="tabs no-print" role="tablist">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button key={key} role="tab" aria-selected={activeTab === key} className={`tab ${activeTab === key ? 'active' : ''}`} onClick={() => changeTab(key)}>
            <Icon size={18} /> {label}
          </button>
        ))}
      </div>

      <div className="colab-card">
        <div className="colab-main">
          <div className="colab-avatar"><IconUser size={26} /></div>
          <div>
            <h3>{colaborador.nome}</h3>
            <p className="small">
              Matrícula: {colaborador.matricula} <span className="sep">|</span> Centro de custo: {colaborador.centroCusto} <span className="sep">|</span> Cargo: {colaborador.cargo}
            </p>
            <p className="small">Situação: <StatusBadge value={colaborador.situacao} /> {pendentes > 0 && <span className="pend-note">{pendentes} pendência{pendentes > 1 ? 's' : ''}</span>}</p>
          </div>
        </div>
        <div className="colab-stats">
          <div><span>Treinamentos</span><strong>{treinamentos.length}</strong></div>
          <div><span>ASO</span><Check ok={asos.some((r) => r.situacao !== 'Vencido')} title={asos.length ? 'ASO válido' : 'Sem ASO'} /></div>
          <div><span>Certificações</span><Check ok={certs.length > 0 && certs.every((r) => r.situacao !== 'Vencido')} title="Certificações" /></div>
        </div>
      </div>

      {!compact && (
        <div className="ficha-content">
          {activeTab === 'Historico' ? (
            <ul className="timeline">
              {historico.length === 0 && <li className="empty">Nenhuma alteração registrada para este colaborador.</li>}
              {historico.map((h) => (
                <li key={h.id}>
                  <span className={`tl-dot tl-${h.acao}`} />
                  <div>
                    <strong>{h.acao}</strong> <span className="muted small">{fmtDateTime(h.data)}</span>
                    <p>{h.descricao}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <RecordsTable rows={porTipo(activeTab)} mode="ficha" emptyText="Nenhum registro deste tipo. Use “Adicionar registro”." />
          )}
          <div className="print-only">
            {['Treinamento', 'ASO', 'Certificação'].filter((t) => t !== activeTab).map((t) => (
              <div key={t}>
                <h4>{TABS.find((x) => x.key === t).label}</h4>
                <RecordsTable rows={porTipo(t)} mode="ficha" />
              </div>
            ))}
          </div>
        </div>
      )}

      {adding && <RecordModal colaboradorId={colaborador.id} defaultTipo={activeTab === 'Historico' ? 'Treinamento' : activeTab} onClose={() => setAdding(false)} />}
      {carteirinha && <Carteirinha colaborador={colaborador} registros={meus} onClose={() => setCarteirinha(false)} />}
    </section>
  );
}
