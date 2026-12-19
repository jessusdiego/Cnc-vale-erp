export default function OrderStats({ orders }) {
  const count = (s) => orders.filter((o) => o.status === s).length
  const pecas = orders.filter((o) => o.status !== 'concluida').reduce((a, o) => a + o.qtd, 0)
  const stats = [
    { label: 'Em usinagem', value: count('usinando'), hint: 'nas máquinas agora' },
    { label: 'Aguardando inspeção', value: count('inspecao'), hint: 'liberar para entrega' },
    { label: 'Atrasadas', value: count('atrasada'), hint: 'prazo vencido', danger: true },
    { label: 'Peças em aberto', value: pecas.toLocaleString('pt-BR'), hint: 'soma das quantidades' },
  ]
  return (
    <section className="stats" aria-label="Resumo das ordens">
      {stats.map((s) => (
        <div key={s.label} className={`stat${s.danger ? ' danger' : ''}`}>
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
          <div className="stat-hint">{s.hint}</div>
        </div>
      ))}
    </section>
  )
}
