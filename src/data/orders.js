export const STATUS = {
  aberta: { label: 'Aberta', tone: 'neutral' },
  programada: { label: 'Programada', tone: 'info' },
  usinando: { label: 'Em usinagem', tone: 'accent' },
  inspecao: { label: 'Inspeção', tone: 'warn' },
  concluida: { label: 'Concluída', tone: 'ok' },
  atrasada: { label: 'Atrasada', tone: 'danger' },
}

export const orders = [
  { id: 'OS-2412', cliente: 'Metalúrgica Paraíba', peca: 'Eixo de transmissão Ø45', qtd: 120, maquina: 'Centro Haas VF-2', prazo: '23/12/2026', status: 'usinando', progresso: 62 },
  { id: 'OS-2411', cliente: 'Agro Vale Implementos', peca: 'Flange de acoplamento', qtd: 40, maquina: 'Torno Romi GL-240', prazo: '22/12/2026', status: 'inspecao', progresso: 94 },
  { id: 'OS-2410', cliente: 'Hidráulica Serra', peca: 'Corpo de válvula 3/4"', qtd: 300, maquina: 'Centro Haas VF-2', prazo: '19/12/2026', status: 'atrasada', progresso: 48 },
  { id: 'OS-2409', cliente: 'Auto Peças Sul', peca: 'Bucha de bronze', qtd: 800, maquina: 'Torno Romi GL-240', prazo: '29/12/2026', status: 'programada', progresso: 0 },
  { id: 'OS-2408', cliente: 'Metalúrgica Paraíba', peca: 'Engrenagem Z32 módulo 2', qtd: 60, maquina: 'Fresa Mazak VCN', prazo: '17/12/2026', status: 'concluida', progresso: 100 },
  { id: 'OS-2407', cliente: 'Usitec Máquinas', peca: 'Suporte de rolamento', qtd: 25, maquina: 'Fresa Mazak VCN', prazo: '05/01/2027', status: 'aberta', progresso: 0 },
  { id: 'OS-2406', cliente: 'Agro Vale Implementos', peca: 'Pino de articulação', qtd: 500, maquina: 'Torno Romi GL-240', prazo: '14/12/2026', status: 'concluida', progresso: 100 },
  { id: 'OS-2405', cliente: 'Hidráulica Serra', peca: 'Tampa de cilindro', qtd: 90, maquina: 'Centro Haas VF-2', prazo: '26/12/2026', status: 'usinando', progresso: 35 },
]
