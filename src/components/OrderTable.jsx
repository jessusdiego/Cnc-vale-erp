import { STATUS } from '../data/orders.js'

const FILTERS = [['todas', 'Todas'], ...Object.entries(STATUS).map(([k, v]) => [k, v.label])]

export default function OrderTable({ orders, filter, onFilter }) {
  return (
    <div className="panel">
      <div className="toolbar" role="group" aria-label="Filtrar por status">
        {FILTERS.map(([key, label]) => (
          <button key={key} className="chip" aria-pressed={filter === key} onClick={() => onFilter(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">OS</th>
              <th scope="col">Cliente / Peça</th>
              <th scope="col">Qtd.</th>
              <th scope="col">Máquina</th>
              <th scope="col">Prazo</th>
              <th scope="col">Status</th>
              <th scope="col">Progresso</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="os-id">{o.id}</td>
                <td>
                  {o.cliente}
                  <div className="cell-sub">{o.peca}</div>
                </td>
                <td className="num">{o.qtd}</td>
                <td>{o.maquina}</td>
                <td className="num">{o.prazo}</td>
                <td>
                  <span className={`tag ${STATUS[o.status].tone}`}>{STATUS[o.status].label}</span>
                </td>
                <td>
                  <div className="progress">
                    <div className={`bar${o.progresso === 100 ? ' done' : ''}`} role="progressbar" aria-valuenow={o.progresso} aria-valuemin={0} aria-valuemax={100} aria-label={`Progresso de ${o.id}`}>
                      <span style={{ width: `${o.progresso}%` }} />
                    </div>
                    <span className="num cell-sub">{o.progresso}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && <p className="empty">Nenhuma ordem encontrada.</p>}
      </div>
    </div>
  )
}
