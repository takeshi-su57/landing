import { CountUp } from './motion';

const stats = [
  { value: 6, label: 'Venues followed', detail: 'gTrade, GMX, Avantis, Jupiter Perps, GMTrade, Hyperliquid' },
  { value: 5, label: 'Chains read', detail: 'Arbitrum, Base, Polygon, Avalanche and Solana' },
  { value: 4, label: 'Layers of rules', detail: 'Leaders, trades, the account and the platform' },
  { value: 3, label: 'Stages to real money', detail: 'Simulation, paper run, then live' },
];

export function StatsSection() {
  return (
    <section className="stats" aria-label="LuckyPlans in numbers">
      <div className="shell">
        <dl className="stats-grid glass">
          {stats.map(({ value, label, detail }, index) => (
            <div key={label} data-reveal style={{ ['--delay' as string]: `${index * 80}ms` }}>
              <dt>{label}</dt>
              <dd className="stat-value">
                <CountUp value={value} />
              </dd>
              <dd className="stat-detail">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
