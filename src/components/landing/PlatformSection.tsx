import {
  Activity,
  ArrowRight,
  Blocks,
  ChartCandlestick,
  Cpu,
  Database,
  MonitorSmartphone,
  Orbit,
  Server,
  ShieldCheck,
  Sun,
  Waypoints,
  type LucideIcon,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { AvntIcon, GmxIcon, GnsIcon } from '../icons/protocols';
import type { SVGProps } from '../icons/types';

interface DiagramItem {
  name: string;
  detail: string;
  Icon?: ComponentType<SVGProps>;
}

interface DiagramLayer {
  title: string;
  summary: string;
  Icon: LucideIcon;
  items: DiagramItem[];
}

const lucide = (Icon: LucideIcon) => (props: SVGProps) => <Icon {...props} />;

/* A plain outline of the platform: what each part is for, not how it is built. */
const layers: DiagramLayer[] = [
  {
    title: 'Sources',
    summary: 'Trade events and market data from the venues traders use',
    Icon: Blocks,
    items: [
      { name: 'Gains Network', detail: 'gTrade', Icon: GnsIcon },
      { name: 'GMX', detail: 'Perpetuals', Icon: GmxIcon },
      { name: 'Avantis', detail: 'Perpetuals', Icon: AvntIcon },
      { name: 'Jupiter Perps', detail: 'On Solana', Icon: lucide(Orbit) },
      { name: 'GMTrade', detail: 'On Solana', Icon: lucide(Waypoints) },
      { name: 'Hyperliquid', detail: 'Traders and prices', Icon: lucide(ChartCandlestick) },
      { name: 'Binance', detail: 'Market data', Icon: lucide(Sun) },
    ],
  },
  {
    title: 'Services',
    summary: 'Separate services, each with one job',
    Icon: Server,
    items: [
      { name: 'Data', detail: 'Collects and checks trade history' },
      { name: 'Research', detail: 'Rankings, simulations and backtests' },
      { name: 'Paper trading', detail: 'Paper money at live prices' },
      { name: 'Execution', detail: 'Real money, only when switched on' },
      { name: 'Signer', detail: 'Holds the keys and is the only thing that signs' },
    ],
  },
  {
    title: 'Controls',
    summary: 'Who may do what, checked on every request',
    Icon: ShieldCheck,
    items: [
      { name: 'Roles', detail: 'Each person sees and does what their role allows' },
      { name: 'Approvals', detail: 'A person approves verdicts and going live' },
      { name: 'Limits', detail: 'A max loss on every real-money account' },
      { name: 'Alerts', detail: 'The team hears at once when something needs attention' },
    ],
  },
  {
    title: 'Workspace',
    summary: 'Where research is planned, run and reviewed',
    Icon: MonitorSmartphone,
    items: [
      { name: 'Web app', detail: 'Research, paper runs and live capital in one place' },
      { name: 'AI research agents', detail: 'Run studies inside the same guardrails' },
      { name: 'Research ledger', detail: 'Every study on record, with its verdict' },
    ],
  },
];

const chains = ['Arbitrum', 'Base', 'Polygon', 'Avalanche', 'Solana'];

const records: DiagramItem[] = [
  { name: 'Trade history', detail: 'Collected once and verified' },
  { name: 'Market data', detail: 'High-resolution prices' },
  { name: 'Results', detail: 'Every finished run, kept with its inputs' },
  { name: 'Backups', detail: 'Kept off the main server' },
];

const lanes = ['Simulations', 'Backtests', 'Paper sessions', 'Data checks'];

function ItemList({ items }: { items: DiagramItem[] }) {
  return (
    <ul className="architecture-items" role="list">
      {items.map(({ name, detail, Icon }) => (
        <li key={name}>
          {Icon ? <Icon size={17} aria-hidden="true" /> : <span className="item-dot" />}
          <span>
            <strong>{name}</strong>
            <small>{detail}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function PlatformSection() {
  return (
    <section id="platform" className="platform section" aria-labelledby="platform-title">
      <div className="shell">
        <div className="platform-intro" data-reveal>
          <div>
            <p className="eyebrow">Platform</p>
            <h2 id="platform-title">From on-chain trades to one account.</h2>
          </div>
          <p className="section-description">
            Separate services collect trade data, run research, trade on paper and execute. A fleet
            of compute nodes runs simulations in parallel, and the keys live apart in a signer, the
            only thing that signs.
          </p>
        </div>

        <div className="architecture-diagram glass" data-reveal>
          <ol className="architecture-layers" role="list" aria-label="Platform layers">
            {layers.map(({ title, summary, Icon, items }, index) => (
              <li
                className="architecture-layer"
                key={title}
                style={{ ['--layer' as string]: index }}
              >
                <div className="layer-head">
                  <span className="icon-tile">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="layer-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{summary}</p>
                <ItemList items={items} />
                {index === 0 ? (
                  <>
                    <p className="architecture-chains-label" aria-hidden="true">
                      Chains read
                    </p>
                    <ul className="architecture-chains" role="list" aria-label="Chains read">
                      {chains.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {index < layers.length - 1 ? (
                  <span className="architecture-arrow" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                ) : null}
              </li>
            ))}
          </ol>

          <div className="architecture-foundation">
            <div
              className="architecture-layer architecture-data"
              role="group"
              aria-labelledby="architecture-data-title"
            >
              <div className="layer-head">
                <span className="icon-tile">
                  <Database size={17} aria-hidden="true" />
                </span>
              </div>
              <h3 id="architecture-data-title">Records</h3>
              <p>One checked record that every chart, replay and backtest reads.</p>
              <ItemList items={records} />
            </div>
            <div
              className="architecture-layer architecture-fleet"
              role="group"
              aria-labelledby="architecture-fleet-title"
            >
              <div className="layer-head">
                <span className="icon-tile">
                  <Cpu size={17} aria-hidden="true" />
                </span>
                <span className="chip chip-brand">Runs in parallel</span>
              </div>
              <h3 id="architecture-fleet-title">Compute nodes</h3>
              <p>
                A fleet of independent machines runs the heavy work side by side. If one stops, its
                work moves to another.
              </p>
              <ul className="architecture-lanes" role="list" aria-label="Kinds of work">
                {lanes.map((lane) => (
                  <li key={lane}>
                    <span className="lane-pulse" aria-hidden="true" />
                    {lane}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="architecture-observe">
            <Activity size={16} aria-hidden="true" />
            <p>
              <strong>Monitoring.</strong> Every service and machine reports its health to one
              place. A service that stops restarts on its own, and the team is alerted if it stays
              down.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
