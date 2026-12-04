import Modal from './Modal';
import { HeartLogo, IconPrinter } from './Icons';
import { fmtDate, initials, toISO, today } from '../utils';

export default function Carteirinha({ colaborador, registros, onClose }) {
  const validos = registros.filter((r) => r.situacao !== 'Vencido').sort((a, b) => a.tipo.localeCompare(b.tipo));
  return (
    <Modal
      title="Carteirinha de habilitações SST"
      onClose={onClose}
      width={620}
      className="print-modal"
      footer={
        <>
          <button className="btn btn-ghost" onClick={onClose}>Fechar</button>
          <button className="btn btn-primary" onClick={() => window.print()}>
            <IconPrinter size={16} /> Imprimir carteirinha
          </button>
        </>
      }
    >
      <div className="carteirinha print-area">
        <div className="cart-head">
          <div className="cart-brand"><HeartLogo size={24} /> <strong>Hertz</strong></div>
          <span>Habilitações de Segurança do Trabalho</span>
        </div>
        <div className="cart-body">
          <div className="cart-photo">{initials(colaborador.nome)}</div>
          <div className="cart-info">
            <strong>{colaborador.nome}</strong>
            <span>Matrícula: {colaborador.matricula}</span>
            <span>Cargo: {colaborador.cargo}</span>
            <span>Centro de custo: {colaborador.centroCusto}</span>
          </div>
        </div>
        <table className="cart-table">
          <thead>
            <tr><th>Habilitação</th><th>Tipo</th><th>Validade</th></tr>
          </thead>
          <tbody>
            {validos.length === 0 && <tr><td colSpan={3}>Nenhuma habilitação válida.</td></tr>}
            {validos.map((r) => (
              <tr key={r.id}><td>{r.descricao}</td><td>{r.tipo}</td><td>{fmtDate(r.vencimento)}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="cart-foot">Emitida em {fmtDate(toISO(today()))} · Gestão SST / SESMT</div>
      </div>
    </Modal>
  );
}
