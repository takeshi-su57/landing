import {
  ArrowRight,
  Blocks,
  ChartCandlestick,
  Cpu,
  Database,
  MonitorSmartphone,
  Network,
  Server,
  type LucideIcon,
} from 'lucide-react';
import type { ComponentType } from 'react';
import {
  ArbitrumIcon,
  BaseIcon,
  EthereumIcon,
  MegaEthIcon,
  PolygonIcon,
} from '../icons/chains';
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

const layers: DiagramLayer[] = [
  {
    title: 'Perpetual DEXs',
    summary: 'Trade events and market data from trading venues',
    Icon: Blocks,
    items: [
      { name: 'Gains Network', detail: 'gTrade v6 to v10', Icon: GnsIcon },
      { name: 'GMX', detail: 'v1 and v2', Icon: GmxIcon },
      { name: 'Avantis', detail: 'v1 and v2', Icon: AvntIcon },
      {
        name: 'Hyperliquid',
        detail: 'Candles, order book, and funding for paper trading',
        Icon: (props: SVGProps) => <ChartCandlestick {...props} />,
      },
    ],
  },
  {
    title: 'Backend services',
    summary: 'One NestJS codebase, run as separate services',
    Icon: Server,
    items: [
      { name: 'Copy trading', detail: 'Turns leader events into follower tasks' },
      { name: 'Analytics', detail: 'Indexes finalized trades into PnL and leaderboards' },
      { name: 'Algo trading', detail: 'Dispatches backtests and paper sessions, reconciles prices' },
      { name: 'Scheduler', detail: 'Queues simulation tasks for the worker fleet' },
    ],
  },
  {
    title: 'API',
    summary: 'NestJS gateway for every client',
    Icon: Network,
    items: [
      { name: 'GraphQL', detail: 'Queries, mutations, and live subscriptions' },
      { name: 'MCP', detail: 'Scoped research tools for agents' },
      { name: 'Worker gateway', detail: 'Signed task, input, and result exchange' },
    ],
  },
  {
    title: 'Clients',
    summary: 'Where you plan, simulate, and review',
    Icon: MonitorSmartphone,
    items: [
      { name: 'Web app', detail: 'Next.js with wallet sign-in' },
      { name: 'Research agents', detail: 'Any MCP client with an issued token' },
    ],
  },
];

const chains: { name: string; Icon: ComponentType<SVGProps> }[] = [
  { name: 'Arbitrum', Icon: ArbitrumIcon },
  { name: 'Base', Icon: BaseIcon },
  { name: 'Polygon', Icon: PolygonIcon },
  { name: 'Ethereum', Icon: EthereumIcon },
  { name: 'MegaETH', Icon: MegaEthIcon },
];

const stores: DiagramItem[] = [
  { name: 'Postgres', detail: 'Plans, trade history, simulations, and results' },
  { name: 'Redis', detail: 'Service messaging and dispatch queues' },
  { name: 'ClickHouse', detail: 'Nervous System event log' },
];

const exampleWorkers = ['Worker A', 'Worker B', 'Worker C'];

function ItemList({ items }: { items: DiagramItem[] }) {
  return (
    <ul className="architecture-items" role="list">
      {items.map(({ name, detail, Icon }) => (
        <li key={name}>
          {Icon ? <Icon size={18} aria-hidden="true" /> : null}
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
        <div className="platform-intro">
          <div>
            <p className="eyebrow">Platform architecture</p>
            <h2 id="platform-title">From on-chain trades to your research.</h2>
          </div>
          <p className="section-description">
            Backend services index trade events from perpetual DEXs and store each trader’s
            position history. A NestJS API serves the web app and research agents, and a separate
            worker fleet runs copy-trading simulations and algo backtests in parallel.
          </p>
        </div>

        <div className="architecture-diagram">
          <ol className="architecture-layers" role="list" aria-label="System layers">
            {layers.map(({ title, summary, Icon, items }, index) => (
              <li className="architecture-layer" key={title}>
                <span className="step-icon">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{summary}</p>
                <ItemList items={items} />
                {index === 0 ? (
                  <p className="architecture-chains-label" aria-hidden="true">
                    Indexed chains
                  </p>
                ) : null}
                {index === 0 ? (
                  <ul className="architecture-chains" role="list" aria-label="Indexed chains">
                    {chains.map(({ name, Icon: ChainIcon }) => (
                      <li key={name} title={name}>
                        <ChainIcon size={16} aria-hidden="true" />
                        <span className="sr-only">{name}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {index < layers.length - 1 ? (
                  <ArrowRight className="architecture-arrow" size={17} aria-hidden="true" />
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
              <span className="step-icon">
                <Database size={19} aria-hidden="true" />
              </span>
              <h3 id="architecture-data-title">Data layer</h3>
              <p>Shared by the backend services and the API</p>
              <ItemList items={stores} />
            </div>
            <div
              className="architecture-layer architecture-fleet"
              role="group"
              aria-labelledby="architecture-fleet-title"
            >
              <span className="step-icon">
                <Cpu size={19} aria-hidden="true" />
              </span>
              <h3 id="architecture-fleet-title">Evaluator worker fleet</h3>
              <p>
                Independent hosts that run simulations, backtests, paper sessions, and price
                collection, and reach the platform only through the worker gateway
              </p>
              <ul className="architecture-workers" role="list" aria-label="Example workers">
                {exampleWorkers.map((worker) => (
                  <li key={worker}>
                    <Cpu size={16} aria-hidden="true" />
                    {worker}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="platform-notes">
          <p className="section-description">
            The copy-trading service follows leader events as blocks arrive. The analytics service
            builds trader history from finalized events and schedules simulation tasks. Workers
            replay those tasks against the follower and portfolio rules you set, and the web app
            receives results and progress over GraphQL subscriptions. The algo trading service
            queues strategy backtests and Hyperliquid paper sessions for the same fleet, and
            publishes one agreed candle series from the prices that workers collect.
          </p>
          <details className="research-details">
            <summary>How workers share the load</summary>
            <p>
              Each worker has its own signing key and starts work after an admin approves it. It
              never connects to the database or queues. It polls the gateway, claims a task on a
              short lease, and renews it with heartbeats. A worker claims a task only when it has
              cached history for that venue and date range, plus free capacity. If its heartbeats
              stop, the lease expires and the task returns to the queue for another worker.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
