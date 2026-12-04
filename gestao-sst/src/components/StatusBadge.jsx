const MAP = {
  'Em dia': 'ok',
  'A vencer': 'warn',
  Vencido: 'danger',
  Crítico: 'danger',
  Atenção: 'warn',
  Controlado: 'ok',
  Ativo: 'ok',
  Afastado: 'neutral',
};

export default function StatusBadge({ value }) {
  return <span className={`badge badge-${MAP[value] || 'neutral'}`}>{value}</span>;
}
