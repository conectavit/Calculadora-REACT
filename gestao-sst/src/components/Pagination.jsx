import { IconChevronLeft, IconChevronRight } from './Icons';
import { fmtNumber } from '../utils';

function pagesToShow(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, page, page - 1, page + 1]);
  if (page <= 4) [2, 3, 4, 5].forEach((p) => set.add(p));
  if (page >= total - 3) [total - 4, total - 3, total - 2, total - 1].forEach((p) => set.add(p));
  const arr = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  arr.forEach((p, i) => {
    if (i > 0 && p - arr[i - 1] > 1) out.push('…' + p);
    out.push(p);
  });
  return out;
}

export default function Pagination({ page, pageSize, total, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);
  return (
    <div className="pagination">
      <span className="muted small">
        Exibindo {fmtNumber(start)} a {fmtNumber(end)} de {fmtNumber(total)} registros
      </span>
      <div className="pages">
        <button className="page-btn" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Página anterior">
          <IconChevronLeft size={16} />
        </button>
        {pagesToShow(page, totalPages).map((p) =>
          typeof p === 'string' ? (
            <span key={p} className="page-ellipsis">…</span>
          ) : (
            <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => onChange(p)}>
              {p}
            </button>
          )
        )}
        <button className="page-btn" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Próxima página">
          <IconChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
