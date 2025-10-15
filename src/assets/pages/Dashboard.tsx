import { Outlet, Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>📊 Dashboard</h2>
        <nav>
          <ul>
            <li><Link to="">Visão Geral</Link></li>
            <li><Link to="perfil">Perfil</Link></li>
            <li><Link to="configuracoes">Configurações</Link></li>
          </ul>
        </nav>
      </aside>

      <section className="dashboard-content">
        <Outlet />
      </section>
    </div>
  )
}
