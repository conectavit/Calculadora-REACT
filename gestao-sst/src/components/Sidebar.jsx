import { HeartLogo, IconAlert, IconCalendar, IconGear, IconHome, IconLayers, IconUser } from './Icons';
import { navigate } from '../router';

export const MENU = [
  { page: 'visao-geral', label: 'Visão geral', icon: IconHome },
  { page: 'ficha', label: 'Ficha individual', icon: IconUser },
  { page: 'registros', label: 'Todos os registros', icon: IconLayers },
  { page: 'pendencias', label: 'Pendências por área', icon: IconAlert },
  { page: 'calendario', label: 'Calendário', icon: IconCalendar },
  { page: 'configuracoes', label: 'Configurações', icon: IconGear },
];

export default function Sidebar({ page, open, onClose }) {
  return (
    <>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <HeartLogo size={30} />
          <span>Hertz</span>
        </div>
        <nav>
          {MENU.map(({ page: p, label, icon: Icon }) => (
            <button key={p} className={`nav-item ${page === p ? 'active' : ''}`} onClick={() => { navigate(p); onClose(); }}>
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-heart" aria-hidden="true">
          <svg viewBox="0 0 48 44"><path d="M24 42S2 28.5 2 14.5C2 7.5 7.4 2 14 2c4.3 0 7.6 2.3 10 5.6C26.4 4.3 29.7 2 34 2c6.6 0 12 5.5 12 12.5C46 28.5 24 42 24 42z" /></svg>
        </div>
        <div className="sidebar-footer">
          <strong>Gestão SST / SESMT</strong>
          <span>Hertz Farmacêutica</span>
        </div>
      </aside>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
    </>
  );
}
