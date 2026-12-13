import { useState } from 'react'
import { ChartNoAxesCombined } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ReferenceDot, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { Snapshot } from '../protocol.ts'

const shortClock = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'short' })
const detailedClock = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'medium' })
const numberFormat = new Intl.NumberFormat('pt-BR')
const tick = { fill: 'var(--label-2)', fontSize: 12 }

export default function AudienceChart({ history, now, summary }: {
  history: Snapshot['history']
  now: number
  summary?: { peak?: number | null, average?: number | null }
}) {
  const [minutes, setMinutes] = useState(30)
  const points = history.filter(point => point.at >= now - minutes * 60_000)
  const available = points.filter((point): point is { at: number, viewers: number } => point.viewers != null)
  const latest = available.at(-1)
  const isFlat = latest != null && available.every(point => point.viewers === latest.viewers)
  const clock = points.length > 1 && points.at(-1)!.at - points[0].at < 180_000 ? detailedClock : shortClock
  return <section className="chart-panel">
    <header className="panel-heading">
      <h2>Evolução da audiência</h2>
      {summary && <dl className="chart-stats" aria-label="Audiência da sessão">
        {([['Pico', summary.peak], ['Média', summary.average]] as const).map(([label, value]) =>
          <div key={label}><dt>{label}</dt><dd>{value == null ? '—' : value.toLocaleString('pt-BR', { maximumFractionDigits: 1 })}</dd></div>)}
      </dl>}
      <div className="segmented" role="group" aria-label="Período do gráfico">
        {[5, 15, 30].map(value => <button key={value} type="button" aria-pressed={minutes === value}
          aria-label={`Últimos ${value} minutos`} onClick={() => setMinutes(value)}>{value} min</button>)}
      </div>
    </header>
    {available.length < 2
      ? <div className="chart-empty">
        <ChartNoAxesCombined size={28} aria-hidden="true" />
        <p>{latest ? 'Aguardando mais amostras para traçar a evolução.' : 'Aguardando amostras de audiência.'}</p>
      </div>
      : <div className="chart-wrap" role="img" aria-label={`Espectadores nos últimos ${minutes} minutos.${isFlat ? ' Sem variação nas amostras disponíveis.' : ''}`}>
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={points} margin={{ top: 12, right: 26, bottom: 0, left: 0 }}>
            <defs><linearGradient id="audience-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--chart)" stopOpacity={0.28} />
              <stop offset="1" stopColor="var(--chart)" stopOpacity={0.02} />
            </linearGradient></defs>
            <CartesianGrid vertical={false} stroke="var(--separator)" />
            <XAxis dataKey="at" type="number" scale="time" domain={['dataMin', 'dataMax']} tickFormatter={value => clock.format(value)}
              tick={tick} axisLine={false} tickLine={false} minTickGap={36} tickMargin={8} height={28} />
            <YAxis domain={isFlat && latest ? [Math.max(0, latest.viewers - 1), latest.viewers + 1] : ['auto', 'auto']}
              allowDecimals={false} tickFormatter={value => numberFormat.format(value)}
              tick={tick} axisLine={false} tickLine={false} tickMargin={6} width={50} />
            <Tooltip labelFormatter={value => detailedClock.format(Number(value))} formatter={value => numberFormat.format(Number(value))}
              cursor={{ stroke: 'var(--label-2)', strokeDasharray: '3 3' }}
              contentStyle={{ background: 'var(--glass-thick)', color: 'var(--label)', border: '1px solid var(--separator)', borderRadius: 14, fontSize: 13 }}
              itemStyle={{ color: 'var(--label)' }} />
            <Area fill="url(#audience-fill)" name="Espectadores" type="linear" dataKey="viewers" stroke="var(--chart)" strokeWidth={2.5}
              dot={false} isAnimationActive={false} connectNulls={false} />
            {latest && <ReferenceDot x={latest.at} y={latest.viewers} r={5} fill="var(--chart)" stroke="var(--card)" strokeWidth={2} />}
          </AreaChart>
        </ResponsiveContainer>
      </div>}
  </section>
}
