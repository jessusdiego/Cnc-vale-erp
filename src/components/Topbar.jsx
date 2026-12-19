import { Menu, Search, Bell } from 'lucide-react'

export default function Topbar({ query, onQuery, onMenu }) {
  return (
    <header className="topbar">
      <button className="menu-btn" onClick={(e) => { e.stopPropagation(); onMenu() }} aria-label="Abrir menu">
        <Menu size={20} />
      </button>
      <div className="search">
        <Search size={16} aria-hidden="true" />
        <label className="sr-only" htmlFor="busca">Buscar ordens</label>
        <input
          id="busca"
          type="search"
          placeholder="Buscar por OS, cliente ou peça"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
        />
      </div>
      <div style={{ flex: 1 }} />
      <button className="icon-btn" aria-label="Notificações">
        <Bell size={18} />
      </button>
    </header>
  )
}
