import PageHeader from './PageHeader';
import KpiCards from '../components/KpiCards';
import SSTManager from '../components/SSTManager';
import RecordModal from '../components/RecordModal';
import { IconPlus } from '../components/Icons';
import { useState } from 'react';

export default function Registros({ params }) {
  const [adding, setAdding] = useState(false);
  return (
    <>
      <PageHeader crumb="SST / Todos os registros" title="Todos os registros" subtitle="Consulta completa de treinamentos, ASO e certificações.">
        <button className="btn btn-primary" onClick={() => setAdding(true)}><IconPlus size={17} /> Adicionar registro</button>
      </PageHeader>
      <KpiCards />
      <SSTManager key={JSON.stringify(params)} initial={params} pageSize={15} showExport />
      {adding && <RecordModal onClose={() => setAdding(false)} />}
    </>
  );
}
