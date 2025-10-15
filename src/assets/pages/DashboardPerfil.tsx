export default function DashboardPerfil() {
  return (
    <div className="page dashboard-perfil">
      <h3>Seu Perfil</h3>
      <div className="profile-grid">
        <div className="avatar">👤</div>
        <div className="info">
          <p><strong>Nome:</strong> João Silva</p>
          <p><strong>Email:</strong> joao.silva@example.com</p>
          <p><strong>Plano:</strong> Gratuito</p>
        </div>
      </div>

      <h4>Atividades recentes</h4>
      <ul>
        <li>Fez login - Hoje</li>
        <li>Atualizou configurações - Ontem</li>
        <li>Conectou conta - 3 dias atrás</li>
      </ul>
    </div>
  )
}
