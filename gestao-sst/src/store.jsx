import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { createSeed } from './data/seed';
import { fmtDate, getStatus, uid } from './utils';

const KEY = 'hertz-gestao-sst-v1';
const StoreContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* dados corrompidos: recria */
  }
  return createSeed();
}

function log(state, acao, descricao, colaboradorId = null) {
  return [{ id: uid('h'), data: Date.now(), acao, descricao, colaboradorId }, ...state.historico].slice(0, 2000);
}

function nomeDe(state, id) {
  return state.colaboradores.find((c) => c.id === id)?.nome || 'Colaborador';
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_RECORD': {
      const rec = { ...action.record, id: uid('r') };
      return {
        ...state,
        registros: [rec, ...state.registros],
        historico: log(state, 'Inclusão', `${rec.tipo} "${rec.descricao}" adicionado para ${nomeDe(state, rec.colaboradorId)} (vence em ${fmtDate(rec.vencimento)}).`, rec.colaboradorId),
      };
    }
    case 'UPDATE_RECORD': {
      const old = state.registros.find((r) => r.id === action.record.id);
      const changes = [];
      if (old) {
        if (old.descricao !== action.record.descricao) changes.push(`descrição: "${old.descricao}" → "${action.record.descricao}"`);
        if (old.dataRealizacao !== action.record.dataRealizacao) changes.push(`realização: ${fmtDate(old.dataRealizacao)} → ${fmtDate(action.record.dataRealizacao)}`);
        if (old.vencimento !== action.record.vencimento) changes.push(`vencimento: ${fmtDate(old.vencimento)} → ${fmtDate(action.record.vencimento)}`);
        if (old.tipo !== action.record.tipo) changes.push(`tipo: ${old.tipo} → ${action.record.tipo}`);
      }
      return {
        ...state,
        registros: state.registros.map((r) => (r.id === action.record.id ? action.record : r)),
        historico: log(state, 'Alteração', `${action.record.tipo} de ${nomeDe(state, action.record.colaboradorId)} alterado${changes.length ? ': ' + changes.join('; ') : ''}.`, action.record.colaboradorId),
      };
    }
    case 'DELETE_RECORD': {
      const rec = state.registros.find((r) => r.id === action.id);
      if (!rec) return state;
      return {
        ...state,
        registros: state.registros.filter((r) => r.id !== action.id),
        historico: log(state, 'Exclusão', `${rec.tipo} "${rec.descricao}" de ${nomeDe(state, rec.colaboradorId)} excluído.`, rec.colaboradorId),
      };
    }
    case 'ADD_EMPLOYEE': {
      const c = { ...action.colaborador, id: uid('c') };
      return {
        ...state,
        colaboradores: [...state.colaboradores, c],
        historico: log(state, 'Inclusão', `Colaborador ${c.nome} (matrícula ${c.matricula}) cadastrado.`, c.id),
      };
    }
    case 'UPDATE_EMPLOYEE': {
      return {
        ...state,
        colaboradores: state.colaboradores.map((c) => (c.id === action.colaborador.id ? action.colaborador : c)),
        historico: log(state, 'Alteração', `Dados cadastrais de ${action.colaborador.nome} atualizados.`, action.colaborador.id),
      };
    }
    case 'UPDATE_CENTRO': {
      return {
        ...state,
        centros: state.centros.map((c) => (c.nome === action.centro.nome ? action.centro : c)),
        historico: log(state, 'Configuração', `Liderança do centro de custo ${action.centro.nome} definida como "${action.centro.lideranca || '—'}".`),
      };
    }
    case 'ADD_CENTRO': {
      return {
        ...state,
        centros: [...state.centros, action.centro],
        historico: log(state, 'Configuração', `Centro de custo ${action.centro.codigo} – ${action.centro.nome} criado.`),
      };
    }
    case 'RESET':
      return createSeed();
    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* armazenamento cheio ou indisponível */
    }
  }, [state]);

  const derived = useMemo(() => {
    const colabById = new Map(state.colaboradores.map((c) => [c.id, c]));
    const registros = state.registros.map((r) => {
      const c = colabById.get(r.colaboradorId);
      return {
        ...r,
        situacao: getStatus(r.vencimento),
        colaborador: c?.nome || '—',
        matricula: c?.matricula || '',
        centroCusto: c?.centroCusto || 'Não Informado',
      };
    });
    return { colabById, registros };
  }, [state.colaboradores, state.registros]);

  const value = useMemo(() => ({ state, dispatch, ...derived }), [state, derived]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
