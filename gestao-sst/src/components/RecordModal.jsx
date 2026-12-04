import { useMemo, useState } from 'react';
import Modal from './Modal';
import { useStore } from '../store';
import { CATALOGO } from '../data/seed';
import { addDays, normalize, parseISO, TIPOS, toISO, today } from '../utils';

export default function RecordModal({ record, colaboradorId, defaultTipo = 'Treinamento', onClose }) {
  const { state, dispatch } = useStore();
  const editing = Boolean(record?.id);
  const [form, setForm] = useState(() => ({
    colaboradorId: record?.colaboradorId || colaboradorId || '',
    tipo: record?.tipo || defaultTipo,
    descricao: record?.descricao || CATALOGO[record?.tipo || defaultTipo][0].nome,
    dataRealizacao: record?.dataRealizacao || toISO(today()),
    vencimento: record?.vencimento || toISO(addDays(today(), CATALOGO[record?.tipo || defaultTipo][0].validade)),
    observacao: record?.observacao || '',
  }));
  const [busca, setBusca] = useState('');
  const [erro, setErro] = useState('');

  const colab = state.colaboradores.find((c) => c.id === form.colaboradorId);
  const sugestoes = useMemo(() => {
    if (!busca) return [];
    const q = normalize(busca);
    return state.colaboradores.filter((c) => normalize(c.nome).includes(q) || c.matricula.includes(q)).slice(0, 6);
  }, [busca, state.colaboradores]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const recalcVencimento = (descricao, tipo, dataRealizacao) => {
    const item = CATALOGO[tipo].find((i) => i.nome === descricao);
    if (item && dataRealizacao) return toISO(addDays(parseISO(dataRealizacao), item.validade));
    return null;
  };

  const onTipo = (tipo) => {
    const descricao = CATALOGO[tipo][0].nome;
    setForm((f) => ({ ...f, tipo, descricao, vencimento: recalcVencimento(descricao, tipo, f.dataRealizacao) || f.vencimento }));
  };
  const onDescricao = (descricao) => {
    setForm((f) => ({ ...f, descricao, vencimento: recalcVencimento(descricao, f.tipo, f.dataRealizacao) || f.vencimento }));
  };
  const onRealizacao = (dataRealizacao) => {
    setForm((f) => ({ ...f, dataRealizacao, vencimento: recalcVencimento(f.descricao, f.tipo, dataRealizacao) || f.vencimento }));
  };

  const salvar = () => {
    if (!form.colaboradorId) return setErro('Selecione o colaborador.');
    if (!form.descricao.trim()) return setErro('Informe a descrição.');
    if (!form.dataRealizacao || !form.vencimento) return setErro('Informe as datas de realização e vencimento.');
    if (form.vencimento < form.dataRealizacao) return setErro('O vencimento não pode ser anterior à realização.');
    if (editing) dispatch({ type: 'UPDATE_RECORD', record: { ...record, ...form } });
    else dispatch({ type: 'ADD_RECORD', record: form });
    onClose();
  };

  return (
    <Modal
      title={editing ? 'Editar registro' : 'Adicionar registro'}
      onClose={onClose}
      footer={
        <>
          <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={salvar}>{editing ? 'Salvar alterações' : 'Adicionar registro'}</button>
        </>
      }
    >
      <div className="form-grid">
        <label className="field span-2">
          <span>Colaborador</span>
          {colab && !busca ? (
            <div className="selected-colab">
              <div>
                <strong>{colab.nome}</strong>
                <div className="muted small">Matrícula {colab.matricula} · {colab.centroCusto}</div>
              </div>
              {!editing && !colaboradorId && (
                <button className="btn btn-ghost btn-sm" onClick={() => set('colaboradorId', '')}>Trocar</button>
              )}
            </div>
          ) : (
            <div className="autocomplete">
              <input autoFocus placeholder="Buscar por nome ou matrícula…" value={busca} onChange={(e) => setBusca(e.target.value)} />
              {sugestoes.length > 0 && (
                <div className="dropdown wide">
                  {sugestoes.map((c) => (
                    <button key={c.id} onClick={() => { set('colaboradorId', c.id); setBusca(''); }}>
                      <span>{c.nome}</span>
                      <span className="muted small">{c.matricula}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </label>
        <label className="field">
          <span>Tipo de controle</span>
          <select value={form.tipo} onChange={(e) => onTipo(e.target.value)}>
            {TIPOS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Descrição</span>
          <input list="catalogo" value={form.descricao} onChange={(e) => onDescricao(e.target.value)} />
          <datalist id="catalogo">
            {CATALOGO[form.tipo].map((i) => <option key={i.nome} value={i.nome} />)}
          </datalist>
        </label>
        <label className="field">
          <span>Data de realização</span>
          <input type="date" value={form.dataRealizacao} onChange={(e) => onRealizacao(e.target.value)} />
        </label>
        <label className="field">
          <span>Vencimento</span>
          <input type="date" value={form.vencimento} onChange={(e) => set('vencimento', e.target.value)} />
        </label>
        <label className="field span-2">
          <span>Observação</span>
          <textarea rows={2} value={form.observacao} onChange={(e) => set('observacao', e.target.value)} placeholder="Opcional" />
        </label>
      </div>
      {erro && <div className="form-error">{erro}</div>}
    </Modal>
  );
}
