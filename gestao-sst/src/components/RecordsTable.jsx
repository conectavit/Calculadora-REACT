import { useState } from 'react';
import StatusBadge from './StatusBadge';
import RowMenu from './RowMenu';
import RecordModal from './RecordModal';
import ConfirmModal from './ConfirmModal';
import { IconEye } from './Icons';
import { navigate } from '../router';
import { useStore } from '../store';
import { fmtDate } from '../utils';

/**
 * mode = 'geral'  → colunas: colaborador, centro, tipo, realização, vencimento, situação, ações
 * mode = 'ficha'  → colunas: descrição, realização, validade, situação, ações
 */
export default function RecordsTable({ rows, mode = 'geral', emptyText = 'Nenhum registro encontrado.' }) {
  const { dispatch } = useStore();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const tipoLabel = rows[0]?.tipo === 'ASO' ? 'Exame' : rows[0]?.tipo === 'Certificação' ? 'Certificação' : 'Treinamento';

  return (
    <>
      <div className="table-wrap">
        <table className="table">
          <thead>
            {mode === 'geral' ? (
              <tr>
                <th>Colaborador</th>
                <th>Centro de custo</th>
                <th>Tipo de controle</th>
                <th>Data de realização</th>
                <th>Vencimento</th>
                <th>Situação</th>
                <th className="center">Ações</th>
              </tr>
            ) : (
              <tr>
                <th>{tipoLabel}</th>
                <th>Realização</th>
                <th>Validade</th>
                <th>Situação</th>
                <th className="center">Ações</th>
              </tr>
            )}
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={mode === 'geral' ? 7 : 5} className="empty">{emptyText}</td>
              </tr>
            )}
            {rows.map((r) =>
              mode === 'geral' ? (
                <tr key={r.id}>
                  <td>
                    <button className="link-plain" onClick={() => navigate('ficha', { id: r.colaboradorId })}>{r.colaborador}</button>
                    <div className="muted small">{r.descricao}</div>
                  </td>
                  <td>{r.centroCusto}</td>
                  <td>{r.tipo}</td>
                  <td>{fmtDate(r.dataRealizacao)}</td>
                  <td>{fmtDate(r.vencimento)}</td>
                  <td><StatusBadge value={r.situacao} /></td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-btn outlined" title="Ver ficha" onClick={() => navigate('ficha', { id: r.colaboradorId, tab: r.tipo })}>
                        <IconEye size={16} />
                      </button>
                      <RowMenu onEdit={() => setEditing(r)} onDelete={() => setDeleting(r)} onOpenFicha={() => navigate('ficha', { id: r.colaboradorId, tab: r.tipo })} />
                    </div>
                  </td>
                </tr>
              ) : (
                <tr key={r.id}>
                  <td>
                    {r.descricao}
                    {r.observacao && <div className="muted small">{r.observacao}</div>}
                  </td>
                  <td>{fmtDate(r.dataRealizacao)}</td>
                  <td>{fmtDate(r.vencimento)}</td>
                  <td><StatusBadge value={r.situacao} /></td>
                  <td>
                    <div className="row-actions">
                      <RowMenu onEdit={() => setEditing(r)} onDelete={() => setDeleting(r)} />
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
      {editing && <RecordModal record={editing} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmModal
          title="Excluir registro"
          message={`Deseja excluir "${deleting.descricao}" de ${deleting.colaborador}? A exclusão ficará registrada no histórico.`}
          confirmLabel="Excluir"
          onConfirm={() => dispatch({ type: 'DELETE_RECORD', id: deleting.id })}
          onClose={() => setDeleting(null)}
        />
      )}
    </>
  );
}
