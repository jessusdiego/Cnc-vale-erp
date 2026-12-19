import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import OrderStats from './components/OrderStats.jsx'
import OrderTable from './components/OrderTable.jsx'
import { orders } from './data/orders.js'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('todas')

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return orders.filter(
      (o) =>
        (filter === 'todas' || o.status === filter) &&
        (!q || [o.id, o.cliente, o.peca].some((t) => t.toLowerCase().includes(q))),
    )
  }, [query, filter])

  return (
    <div className="app">
      <Sidebar open={menuOpen} />
      <div className="main" onClick={() => menuOpen && setMenuOpen(false)}>
        <Topbar query={query} onQuery={setQuery} onMenu={() => setMenuOpen((v) => !v)} />
        <main className="content">
          <div className="page-head">
            <div>
              <h1>Ordens de serviço</h1>
              <p>Acompanhe a produção, prazos e status de cada peça.</p>
            </div>
            <button className="btn btn-primary">
              <Plus size={16} aria-hidden="true" />
              Nova ordem
            </button>
          </div>
          <OrderStats orders={orders} />
          <OrderTable orders={visible} filter={filter} onFilter={setFilter} />
        </main>
      </div>
    </div>
  )
}
