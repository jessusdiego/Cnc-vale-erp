import { ClipboardList, LayoutDashboard, Users, Package, Cog, FileText, Settings } from 'lucide-react'

const groups = [
  {
    label: 'Operação',
    items: [
      { icon: LayoutDashboard, text: 'Painel' },
      { icon: ClipboardList, text: 'Ordens de serviço', badge: 8, current: true },
      { icon: Cog, text: 'Máquinas' },
    ],
  },
  {
    label: 'Gestão',
    items: [
      { icon: Users, text: 'Clientes' },
      { icon: Package, text: 'Estoque' },
      { icon: FileText, text: 'Orçamentos' },
    ],
  },
]

export default function Sidebar({ open }) {
  return (
    <aside className={`sidebar${open ? ' open' : ''}`} aria-label="Navegação principal">
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">CV</div>
        <div>
          <div className="brand-name">CNC Vale</div>
          <div className="brand-sub">ERP · Usinagem</div>
        </div>
      </div>
      <nav className="nav">
        {groups.map((g) => (
          <div key={g.label}>
            <div className="nav-label">{g.label}</div>
            {g.items.map(({ icon: Icon, text, badge, current }) => (
              <button key={text} className="nav-item" aria-current={current ? 'page' : undefined}>
                <Icon size={18} aria-hidden="true" />
                {text}
                {badge ? <span className="badge">{badge}</span> : null}
              </button>
            ))}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <button className="nav-item">
          <Settings size={18} aria-hidden="true" />
          Configurações
        </button>
      </nav>
      <div className="user">
        <div className="avatar" aria-hidden="true">JD</div>
        <div>
          Jessus Diego
          <small>Administrador</small>
        </div>
      </div>
    </aside>
  )
}
