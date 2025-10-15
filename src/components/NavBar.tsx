import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth';

export default function NavBar() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/sobre">Sobre</Link>
      <Link to="/contato">Contato</Link>
      {!isAuthenticated && <Link to="/login">Login</Link>}
      {isAuthenticated && <>
        <Link to="/perfil">Perfil</Link>
        <Link to="/dashboard">Dashboard</Link>
        <button onClick={handleLogout} className="logout-button">Sair</button>
      </>}
    </nav>
  );
}
