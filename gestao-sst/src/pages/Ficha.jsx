import { useEffect, useMemo, useState } from 'react';
import PageHeader from './PageHeader';
import FichaPanel, { TABS } from '../components/FichaPanel';
import { IconSearch } from '../components/Icons';
import { navigate } from '../router';
import { useStore } from '../store';
import { normalize } from '../utils';

export default function Ficha({ params }) {
  const { state } = useStore();
  const [busca, setBusca] = useState('');
  const fallback = localStorage.getItem('hertz-sst-ultima-ficha');
  const colab =
    state.colaboradores.find((c) => c.id === params.id) ||
    state.colaboradores.find((c) => c.id === fallback) ||
    state.colaboradores[0];
  const tab = TABS.some((t) => t.key === params.tab) ? params.tab : 'Treinamento';

  useEffect(() => {
    if (colab) localStorage.setItem('hertz-sst-ultima-ficha', colab.id);
  }, [colab]);

  const sugestoes = useMemo(() => {
    if (busca.trim().length < 2) return [];
    const q = normalize(busca);
    return state.colaboradores.filter((c) => normalize(c.nome).includes(q) || c.matricula.includes(q)).slice(0, 8);
  }, [busca, state.colaboradores]);

  return (
    <>
      <PageHeader crumb="SST / Ficha individual" title="Ficha individual" subtitle="Treinamentos, ASO, certificações e histórico de cada colaborador.">
        <div className="autocomplete ficha-search no-print">
          <IconSearch size={17} />
          <input placeholder="Buscar outro colaborador por nome ou matrícula…" value={busca} onChange={(e) => setBusca(e.target.value)} />
          {sugestoes.length > 0 && (
            <div className="dropdown wide">
              {sugestoes.map((c) => (
                <button key={c.id} onClick={() => { navigate('ficha', { id: c.id, tab }); setBusca(''); }}>
                  <span>{c.nome}</span>
                  <span className="muted small">{c.matricula} · {c.centroCusto}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </PageHeader>
      {colab ? (
        <FichaPanel colaborador={colab} tab={tab} onTab={(t) => navigate('ficha', { id: colab.id, tab: t })} />
      ) : (
        <div className="card empty">Nenhum colaborador cadastrado.</div>
      )}
    </>
  );
}
