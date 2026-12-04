import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import VisaoGeral from './pages/VisaoGeral';
import Ficha from './pages/Ficha';
import Registros from './pages/Registros';
import Pendencias from './pages/Pendencias';
import Calendario from './pages/Calendario';
import Configuracoes from './pages/Configuracoes';
import { useRoute } from './router';

const PAGES = {
  'visao-geral': VisaoGeral,
  ficha: Ficha,
  registros: Registros,
  pendencias: Pendencias,
  calendario: Calendario,
  configuracoes: Configuracoes,
};

export default function App() {
  const { page, params } = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const Page = PAGES[page] || VisaoGeral;
  return (
    <div className="app">
      <Sidebar page={PAGES[page] ? page : 'visao-geral'} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="content">
          <Page params={params} />
        </main>
      </div>
    </div>
  );
}
