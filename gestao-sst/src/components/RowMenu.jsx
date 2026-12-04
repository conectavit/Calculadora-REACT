import { useEffect, useRef, useState } from 'react';
import { IconDots, IconEdit, IconTrash, IconUser } from './Icons';

export default function RowMenu({ onEdit, onDelete, onOpenFicha }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const act = (fn) => () => {
    setOpen(false);
    fn();
  };

  return (
    <div className="row-menu" ref={ref}>
      <button className="icon-btn outlined" onClick={() => setOpen((o) => !o)} aria-label="Mais ações">
        <IconDots size={16} />
      </button>
      {open && (
        <div className="dropdown">
          {onOpenFicha && (
            <button onClick={act(onOpenFicha)}>
              <IconUser size={16} /> Abrir ficha
            </button>
          )}
          <button onClick={act(onEdit)}>
            <IconEdit size={16} /> Editar registro
          </button>
          <button className="danger" onClick={act(onDelete)}>
            <IconTrash size={16} /> Excluir registro
          </button>
        </div>
      )}
    </div>
  );
}
