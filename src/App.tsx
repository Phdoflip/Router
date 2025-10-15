import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './assets/pages/Home';
import Sobre from './assets/pages/Sobre';
import Contato from './assets/pages/Contato';
import Login from './assets/pages/Login';
import Perfil from './assets/pages/Perfil';
import NavBar from './components/NavBar';
import Dashboard from './assets/pages/Dashboard';
import DashboardHome from './assets/pages/DashboardHome';
import DashboardPerfil from './assets/pages/DashboardPerfil';
import DashboardConfiguracoes from './assets/pages/DashboardConfiguracoes';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
    <Router>
      <header>
        <h1></h1>
      </header>

      <NavBar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/login" element={<Login />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
            <Route index element={<DashboardHome />} />
            <Route path="perfil" element={<DashboardPerfil />} />
            <Route path="configuracoes" element={<DashboardConfiguracoes />} />
          </Route>
        </Routes>
      </main>

      <footer>
        <p>© 2025</p>
      </footer>
    </Router>
    </AuthProvider>
  );
}
