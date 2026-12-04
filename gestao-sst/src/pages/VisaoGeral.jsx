import PageHeader from './PageHeader';
import KpiCards from '../components/KpiCards';
import FichaPanel from '../components/FichaPanel';
import SSTManager from '../components/SSTManager';
import PendenciasTable from '../components/PendenciasTable';
import { navigate } from '../router';
import { useStore } from '../store';

export default function VisaoGeral() {
  const { state } = useStore();
  const lastId = localStorage.getItem('hertz-sst-ultima-ficha');
  const colab = state.colaboradores.find((c) => c.id === lastId) || state.colaboradores[0];
  return (
    <>
      <PageHeader title="Gestão de Segurança do Trabalho" subtitle="Controle de treinamentos, ASO, certificações e requisitos legais." />
      <KpiCards />
      {colab && (
        <FichaPanel
          colaborador={colab}
          compact
          onTab={(tab) => navigate('ficha', { id: colab.id, tab })}
          header={<button className="link small" onClick={() => navigate('ficha', { id: colab.id })}>Abrir ficha completa →</button>}
        />
      )}
      <SSTManager pageSize={5} />
      <PendenciasTable limit={3} />
    </>
  );
}
