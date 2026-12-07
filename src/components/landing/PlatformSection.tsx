import {
  Activity,
  ArrowRight,
  Blocks,
  ChartCandlestick,
  Cpu,
  Database,
  MonitorSmartphone,
  Network,
  Orbit,
  Server,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { ArbitrumIcon, BaseIcon, EthereumIcon, MegaEthIcon, PolygonIcon } from '../icons/chains';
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

const layers: DiagramLayer[] = [
  {
    title: 'Sources',
    summary: 'Trade events and market data from venues and exchanges',
    Icon: Blocks,
    items: [
      { name: 'Gains Network', detail: 'gTrade v6 to v10', Icon: GnsIcon },
      { name: 'GMX', detail: 'v1 and v2', Icon: GmxIcon },
      { name: 'Avantis', detail: 'v1 and v2', Icon: AvntIcon },
      {
        name: 'Jupiter Perps',
        detail: 'Daily fill ingest',
        Icon: lucide(Orbit),
      },
      {
        name: 'Hyperliquid',
        detail: 'Candles, order book, funding',
        Icon: lucide(ChartCandlestick),
      },
      { name: 'Binance', detail: 'One-second spot archive', Icon: lucide(Sun) },
    ],
  },
  {
    title: 'Server roles',
    summary: 'One NestJS codebase, run as separate roles',
    Icon: Server,
    items: [
      {
        name: 'Copy trading',
        detail: 'Scans contracts and routes leader actions',
      },
      {
        name: 'Analytics',
        detail: 'Leaderboards, PnL snapshots, simulation dispatch',
      },
      {
        name: 'Algo trading',
        detail: 'Backtests, searches, paper sessions, price reconcile',
      },
    ],
  },
  {
    title: 'API',
    summary: 'The single front door for people, agents and nodes',
    Icon: Network,
    items: [
      { name: 'GraphQL', detail: 'Queries, mutations, live subscriptions' },
      { name: 'MCP', detail: 'Permission-checked research tools' },
      {
        name: 'Node gateway',
        detail: 'Signed task exchange and gRPC sessions',
      },
      { name: 'Notifications', detail: 'Telegram cards and webhooks' },
    ],
  },
  {
    title: 'Clients',
    summary: 'Where research is planned, run and reviewed',
    Icon: MonitorSmartphone,
    items: [
      { name: 'Web app', detail: 'Three products on one rail, wallet sign-in' },
      { name: 'AI agents', detail: 'Claude, Codex or any MCP client' },
      { name: 'Research agent', detail: 'Unattended, supervised sessions' },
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
  {
    name: 'Postgres',
    detail: 'Trade history, live runs and the knowledge store',
  },
  { name: 'Redis', detail: 'Service messaging and dispatch queues' },
  { name: 'ClickHouse', detail: 'Nervous system events and traces' },
  {
    name: 'Archive',
    detail: 'Verified market data and finished runs, as files',
  },
];

const lanes = ['Simulations', 'Backtests', 'Paper sessions', 'Data ingest'];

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
            <p className="eyebrow">Platform architecture</p>
            <h2 id="platform-title">From on-chain trades to your research.</h2>
          </div>
          <p className="section-description">
            Server roles index trade events and market data into one store. A single API serves the
            web app, AI agents and the node fleet, where independent machines run simulations,
            backtests and data ingest in parallel.
          </p>
        </div>

        <div className="architecture-diagram" data-reveal>
          <ol className="architecture-layers" role="list" aria-label="System layers">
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
                      Indexed chains
                    </p>
                    <ul className="architecture-chains" role="list" aria-label="Indexed chains">
                      {chains.map(({ name, Icon: ChainIcon }) => (
                        <li key={name} title={name}>
                          <ChainIcon size={16} aria-hidden="true" />
                          <span className="sr-only">{name}</span>
                        </li>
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
              <h3 id="architecture-data-title">Data layer</h3>
              <p>Shared by the server roles and the API. Nodes never connect to it.</p>
              <ItemList items={stores} />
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
                <span className="chip chip-brand">Go controls · TypeScript calculates</span>
              </div>
              <h3 id="architecture-fleet-title">Node fleet</h3>
              <p>
                Independent machines that reach the platform only through the gateway. A Go host
                supervises each node’s TypeScript engine and keeps a live session open, so new work
                starts in a fraction of a second.
              </p>
              <ul className="architecture-lanes" role="list" aria-label="Work lanes">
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
              <strong>Nervous system.</strong> Every role and node emits structured events to one
              log, so issues, traces and alerts cover the whole platform. Services restart on their
              own after a crash, and an alert fires if one stays down or the log itself goes dark.
            </p>
          </div>
        </div>

        <div className="platform-notes" data-reveal>
          <p className="section-description">
            The copy-trading role follows leader events as blocks arrive. Analytics builds trader
            history from finalized events and schedules simulation tasks, which nodes replay against
            your follower and portfolio rules. Results and progress reach the web app over GraphQL
            subscriptions. The algo-trading role queues backtests, parameter searches and paper
            sessions for the same fleet, and publishes one agreed candle series from the prices
            nodes collect. Finished runs leave the database for a shared file archive and reopen
            from it when someone looks at them again.
          </p>
          <div className="platform-disclosures">
            <details className="disclosure">
              <summary>How nodes share the load</summary>
              <p>
                Each node has its own signing key and starts work after an admin approves it. It
                claims a task on a short lease only when it advertises the capability, holds the
                cached history for that venue and date range, and has free capacity. Heartbeats
                renew the lease; if they stop, the task returns to the queue for another node.
                Pausing, draining and configuration changes reach a node through its live session,
                without waiting for the next poll.
              </p>
            </details>
            <details className="disclosure">
              <summary>How the codebase stays legible</summary>
              <p>
                The code is mapped into 13 domains, each with a dependency budget. Automated checks
                fail a change that crosses a boundary it should not, and every change ships with a
                plain-words note on how the running system is different.
              </p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
