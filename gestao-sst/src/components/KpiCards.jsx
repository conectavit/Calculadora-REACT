import { useMemo } from 'react';
import { IconCalendar, IconCheckCircle, IconChevronRight, IconLayers, IconUsers } from './Icons';
import { navigate } from '../router';
import { useStore } from '../store';
import { fmtNumber } from '../utils';

export default function KpiCards() {
  const { registros } = useStore();
  const k = useMemo(() => {
    const out = { vencidos: 0, aVencer: 0, emDia: 0 };
    const colabs = new Set();
    registros.forEach((r) => {
      colabs.add(r.colaboradorId);
      if (r.situacao === 'Vencido') out.vencidos++;
      else if (r.situacao === 'A vencer') out.aVencer++;
      else out.emDia++;
    });
    return { ...out, total: registros.length, colaboradores: colabs.size };
  }, [registros]);

  const cards = [
    { label: 'Vencidos', value: k.vencidos, tone: 'danger', icon: IconCalendar, go: () => navigate('registros', { situacao: 'Vencido' }) },
    { label: 'A vencer em 30 dias', value: k.aVencer, tone: 'warn', icon: IconCalendar, go: () => navigate('registros', { situacao: 'A vencer' }) },
    { label: 'Em dia', value: k.emDia, tone: 'ok', icon: IconCheckCircle, go: () => navigate('registros', { situacao: 'Em dia' }) },
    { label: 'Total de registros', value: k.total, tone: 'primary', icon: IconLayers, go: () => navigate('registros') },
    { label: 'Colaboradores/ requisitos', value: k.colaboradores, tone: 'primary', icon: IconUsers, go: () => navigate('pendencias') },
  ];

  return (
    <div className="kpis">
      {cards.map(({ label, value, tone, icon: Icon, go }) => (
        <button key={label} className={`kpi kpi-${tone}`} onClick={go}>
          <div className="kpi-top">
            <span className="kpi-icon"><Icon size={20} /></span>
            <span className="kpi-label">{label}</span>
          </div>
          <div className="kpi-bottom">
            <span className="kpi-value">{fmtNumber(value)}</span>
            <IconChevronRight size={18} className="kpi-arrow" />
          </div>
        </button>
      ))}
    </div>
  );
}
