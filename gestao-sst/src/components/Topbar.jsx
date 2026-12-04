import { useEffect, useMemo, useRef, useState } from 'react';
import { IconBell, IconMenu, IconSearch, IconUser } from './Icons';
import { navigate } from '../router';
import { useStore } from '../store';
import { daysUntil, fmtDate, normalize } from '../utils';

function useClickOutside(open, setOpen) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open, setOpen]);
  return ref;
}

export default function Topbar({ onMenu }) {
  const { state, registros } = useStore();
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const [bell, setBell] = useState(false);
  const searchRef = useClickOutside(focus, setFocus);
  const bellRef = useClickOutside(bell, setBell);

  const sugestoes = useMemo(() => {
    if (q.trim().length < 2) return [];
    const n = normalize(q);
    return state.colaboradores
      .filter((c) => normalize(c.nome).includes(n) || c.matricula.includes(n) || normalize(c.centroCusto).includes(n))
      .slice(0, 7);
  }, [q, state.colaboradores]);

  const proximos = useMemo(
    () => registros.filter((r) => r.situacao === 'A vencer').sort((a, b) => a.vencimento.localeCompare(b.vencimento)),
    [registros]
  );
  const vencidos = useMemo(() => registros.filter((r) => r.situacao === 'Vencido').length, [registros]);

  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate('registros', { q: q.trim() });
    setFocus(false);
  };

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Abrir menu">
        <IconMenu />
      </button>
      <div className="topbar-title">
        <strong>Hertz</strong>
        <span className="divider" />
        <span>Gestão SST</span>
      </div>
      <form className="search" onSubmit={submit} ref={searchRef}>
        <IconSearch size={17} />
        <input
          placeholder="Buscar colaborador, matrícula, centro de custo…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
        />
        {focus && sugestoes.length > 0 && (
          <div className="dropdown wide">
            {sugestoes.map((c) => (
              <button
                type="button"
                key={c.id}
                onClick={() => {
                  navigate('ficha', { id: c.id });
                  setQ('');
                  setFocus(false);
                }}
              >
                <span>{c.nome}</span>
                <span className="muted small">{c.matricula} · {c.centroCusto}</span>
              </button>
            ))}
            <button type="submit" className="dropdown-footer">Ver todos os registros para “{q}”</button>
          </div>
        )}
      </form>
      <div className="topbar-actions">
        <div className="bell" ref={bellRef}>
          <button className="icon-btn" onClick={() => setBell((b) => !b)} aria-label="Notificações">
            <IconBell size={21} />
            {(proximos.length > 0 || vencidos > 0) && <span className="dot" />}
          </button>
          {bell && (
            <div className="dropdown notif">
              <div className="notif-head">Notificações</div>
              <button onClick={() => { navigate('registros', { situacao: 'Vencido' }); setBell(false); }}>
                <span className="badge badge-danger">{vencidos}</span>
                <span>registros vencidos</span>
              </button>
              <button onClick={() => { navigate('registros', { situacao: 'A vencer' }); setBell(false); }}>
                <span className="badge badge-warn">{proximos.length}</span>
                <span>vencem nos próximos 30 dias</span>
              </button>
              {proximos.slice(0, 5).map((r) => (
                <button key={r.id} className="notif-item" onClick={() => { navigate('ficha', { id: r.colaboradorId }); setBell(false); }}>
                  <span>
                    <strong>{r.colaborador}</strong>
                    <span className="muted small block">{r.descricao}</span>
                  </span>
                  <span className="muted small">{fmtDate(r.vencimento)} · {daysUntil(r.vencimento)}d</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="avatar" title="Usuário SESMT">
          <IconUser size={18} />
        </div>
      </div>
    </header>
  );
}
