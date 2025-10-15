export default function DashboardHome() {
  return (
    <div className="page dashboard-home">
      <h3>Visão Geral</h3>
      <p>Bem-vindo ao painel. Aqui estão alguns dados fictícios:</p>

      <div className="cards">
        <div className="card">
          <h4>Usuários</h4>
          <p>1.234</p>
        </div>
        <div className="card">
          <h4>Atividades Hoje</h4>
          <p>98</p>
        </div>
        <div className="card">
          <h4>Novos Leads</h4>
          <p>12</p>
        </div>
      </div>
    </div>
  )
}
