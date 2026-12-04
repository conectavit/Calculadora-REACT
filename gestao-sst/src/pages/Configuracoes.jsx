import { useState } from 'react';
import PageHeader from './PageHeader';
import ConfirmModal from '../components/ConfirmModal';
import { IconDownload, IconPlus } from '../components/Icons';
import { useStore } from '../store';
import { downloadCSV, fmtDate, fmtDateTime } from '../utils';
import { CATALOGO } from '../data/seed';

const CARGO_VAZIO = { nome: '', matricula: '', centroCusto: '', cargo: '', situacao: 'Ativo' };

export default function Configuracoes() {
  const { state, dispatch, registros } = useStore();
  const [novo, setNovo] = useState(CARGO_VAZIO);
  const [novoCentro, setNovoCentro] = useState({ codigo: '', nome: '', lideranca: '' });
  const [msg, setMsg] = useState('');
  const [reset, setReset] = useState(false);

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000); };

  const addColab = (e) => {
    e.preventDefault();
    if (!novo.nome.trim() || !novo.matricula.trim() || !novo.centroCusto) return flash('Preencha nome, matrícula e centro de custo.');
    if (state.colaboradores.some((c) => c.matricula === novo.matricula.trim())) return flash('Já existe um colaborador com essa matrícula.');
    dispatch({ type: 'ADD_EMPLOYEE', colaborador: { ...novo, nome: novo.nome.trim(), matricula: novo.matricula.trim() } });
    setNovo(CARGO_VAZIO);
    flash('Colaborador cadastrado com sucesso.');
  };

  const addCentro = (e) => {
    e.preventDefault();
    if (!novoCentro.codigo.trim() || !novoCentro.nome.trim()) return flash('Informe código e nome do centro de custo.');
    if (state.centros.some((c) => c.nome.toLowerCase() === novoCentro.nome.trim().toLowerCase())) return flash('Centro de custo já existe.');
    dispatch({ type: 'ADD_CENTRO', centro: { codigo: novoCentro.codigo.trim(), nome: novoCentro.nome.trim(), lideranca: novoCentro.lideranca.trim() } });
    setNovoCentro({ codigo: '', nome: '', lideranca: '' });
    flash('Centro de custo criado.');
  };

  const exportar = () =>
    downloadCSV('base-completa-sst.csv', [
      ['Colaborador', 'Matrícula', 'Centro de custo', 'Tipo', 'Descrição', 'Realização', 'Vencimento', 'Situação', 'Observação'],
      ...registros.map((r) => [r.colaborador, r.matricula, r.centroCusto, r.tipo, r.descricao, fmtDate(r.dataRealizacao), fmtDate(r.vencimento), r.situacao, r.observacao]),
    ]);

  return (
    <>
      <PageHeader crumb="SST / Configurações" title="Configurações" subtitle="Centros de custo, lideranças, colaboradores e base de dados." />
      {msg && <div className="toast">{msg}</div>}

      <section className="card">
        <h2 className="card-title">Centros de custo e lideranças</h2>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Código</th><th>Centro de custo</th><th>Liderança responsável</th><th>Colaboradores</th></tr></thead>
            <tbody>
              {state.centros.map((c) => (
                <tr key={c.nome}>
                  <td>{c.codigo}</td>
                  <td>{c.nome}</td>
                  <td>
                    <input
                      className="inline-input"
                      defaultValue={c.lideranca}
                      placeholder="Definir liderança…"
                      onBlur={(e) => e.target.value !== c.lideranca && dispatch({ type: 'UPDATE_CENTRO', centro: { ...c, lideranca: e.target.value.trim() } })}
                    />
                  </td>
                  <td>{state.colaboradores.filter((x) => x.centroCusto === c.nome).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <form className="inline-form" onSubmit={addCentro}>
          <input placeholder="Código" value={novoCentro.codigo} onChange={(e) => setNovoCentro({ ...novoCentro, codigo: e.target.value })} />
          <input placeholder="Nome do centro de custo" value={novoCentro.nome} onChange={(e) => setNovoCentro({ ...novoCentro, nome: e.target.value })} />
          <input placeholder="Liderança responsável" value={novoCentro.lideranca} onChange={(e) => setNovoCentro({ ...novoCentro, lideranca: e.target.value })} />
          <button className="btn btn-outline"><IconPlus size={16} /> Adicionar centro</button>
        </form>
      </section>

      <section className="card">
        <h2 className="card-title">Cadastrar colaborador</h2>
        <form className="form-grid cols-5" onSubmit={addColab}>
          <label className="field"><span>Nome completo</span><input value={novo.nome} onChange={(e) => setNovo({ ...novo, nome: e.target.value })} /></label>
          <label className="field"><span>Matrícula</span><input value={novo.matricula} onChange={(e) => setNovo({ ...novo, matricula: e.target.value })} /></label>
          <label className="field">
            <span>Centro de custo</span>
            <select value={novo.centroCusto} onChange={(e) => setNovo({ ...novo, centroCusto: e.target.value })}>
              <option value="">Selecione…</option>
              {state.centros.map((c) => <option key={c.nome}>{c.nome}</option>)}
            </select>
          </label>
          <label className="field"><span>Cargo</span><input value={novo.cargo} onChange={(e) => setNovo({ ...novo, cargo: e.target.value })} /></label>
          <div className="field"><span>&nbsp;</span><button className="btn btn-primary"><IconPlus size={16} /> Cadastrar</button></div>
        </form>
      </section>

      <section className="card">
        <h2 className="card-title">Catálogo de requisitos e validades</h2>
        <div className="catalog">
          {Object.entries(CATALOGO).map(([tipo, itens]) => (
            <div key={tipo}>
              <h4>{tipo}</h4>
              <ul>{itens.map((i) => <li key={i.nome}><span>{i.nome}</span><span className="muted small">{i.validade} dias</span></li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Base de dados</h2>
        <p className="muted">Os dados ficam salvos neste navegador. {state.colaboradores.length} colaboradores · {state.registros.length} registros · {state.historico.length} eventos no histórico.</p>
        <div className="head-actions">
          <button className="btn btn-outline" onClick={exportar}><IconDownload size={16} /> Exportar base (CSV)</button>
          <button className="btn btn-danger" onClick={() => setReset(true)}>Restaurar dados de exemplo</button>
        </div>
        <h4 className="mt">Últimas alterações</h4>
        <ul className="timeline">
          {state.historico.slice(0, 8).map((h) => (
            <li key={h.id}><span className={`tl-dot tl-${h.acao}`} /><div><strong>{h.acao}</strong> <span className="muted small">{fmtDateTime(h.data)}</span><p>{h.descricao}</p></div></li>
          ))}
        </ul>
      </section>
      {reset && (
        <ConfirmModal
          title="Restaurar dados de exemplo"
          message="Todos os registros, colaboradores e histórico atuais serão substituídos pelos dados de exemplo. Deseja continuar?"
          confirmLabel="Restaurar"
          onConfirm={() => dispatch({ type: 'RESET' })}
          onClose={() => setReset(false)}
        />
      )}
    </>
  );
}
