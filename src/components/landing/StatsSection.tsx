import { CountUp } from './motion';

const stats = [
  { value: 6, label: 'Data sources', detail: 'Four perpetual DEXs, Hyperliquid and Binance' },
  { value: 5, label: 'Chains indexed', detail: 'Arbitrum, Base, Polygon, Ethereum, MegaETH' },
  { value: 1, suffix: ' s', label: 'Candle resolution', detail: 'Verified against provider checksums' },
  { value: 0, label: 'Orders sent by paper trading', detail: 'No venue credentials are held' },
];

export function StatsSection() {
  return (
    <section className="stats" aria-label="LuckyPlan in numbers">
      <div className="shell">
        <dl className="stats-grid">
          {stats.map(({ value, suffix, label, detail }, index) => (
            <div key={label} data-reveal style={{ ['--delay' as string]: `${index * 80}ms` }}>
              <dt>{label}</dt>
              <dd className="stat-value">
                <CountUp value={value} suffix={suffix} />
              </dd>
              <dd className="stat-detail">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
