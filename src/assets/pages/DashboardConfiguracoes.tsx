export default function DashboardConfiguracoes() {
  return (
    <div className="page dashboard-configuracoes">
      <h3>Configurações</h3>
      <p>Ajuste suas preferências abaixo (apenas exemplos):</p>

      <div className="setting">
        <label>
          <input type="checkbox" defaultChecked /> Receber notificações por email
        </label>
      </div>

      <div className="setting">
        <label>
          <input type="checkbox" /> Ativar modo escuro
        </label>
      </div>

      <div className="setting">
        <button>Salvar alterações</button>
      </div>
    </div>
  )
}
