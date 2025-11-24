import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Integrantes from './pages/Integrantes';
import Sobre from './pages/Sobre';
import FAQ from './pages/FAQ';
import Dashboard from './pages/Dashboard';
import CatalogoCursos from './pages/CatalogoCursos';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="integrantes" element={<Integrantes />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="faq" element={<FAQ />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="catalogo" element={<CatalogoCursos />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;

