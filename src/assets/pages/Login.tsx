import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/auth';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Carregando...');

    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          password,
          expiresInMins: 30,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage('✅ Login bem-sucedido!');
        console.log('Usuário logado:', data);

        // salvar token via contexto
        login(data.token);

        // redirecionar ao dashboard
        setTimeout(() => navigate('/dashboard'), 300);
      } else {
        setMessage(`❌ Erro: ${data.message || 'Credenciais inválidas'}`);
      }
    } catch (_error) {
      setMessage('⚠️ Erro ao conectar com o servidor.');
    }
  };

  return (
    <div className="login-container">
      <h1>Login</h1>

      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Usuário:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Digite seu usuário"
          />
        </div>

        <div className="form-group">
          <label>Senha:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Digite sua senha"
          />
        </div>

        <button type="submit">Entrar</button>
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}
