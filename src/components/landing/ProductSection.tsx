import {
  Activity,
  AppWindow,
  BookOpen,
  Bot,
  ChartColumn,
  Check,
  Cpu,
  Database,
  GitBranch,
  HardDrive,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Trophy,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { useId, useRef, useState, type KeyboardEvent } from 'react';

interface Module {
  label: string;
  Icon: LucideIcon;
}

interface Area {
  id: string;
  tab: string;
  Icon: LucideIcon;
  title: string;
  body: string;
  points: string[];
  modules: Module[];
  visual: { caption: string; rows: [string, string, string?][] };
}

const areas: Area[] = [
  {
    id: 'copy',
    tab: 'Copy Trading',
    Icon: Trophy,
    title: 'Pick a trader with the evidence in front of you.',
    body: 'Leaderboards rank traders only on what was known before each window, so a ranking never leans on the future. A research replays following them as one account, and the trading desk runs the winning setup on paper and then live.',
    points: [
      'Mirror a trader or take the opposite side',
      'Change the account rules and see the same trades again as a new variant',
      'Publish a finished variant to a paper run from the research page',
    ],
    modules: [
      { label: 'Leaderboards', Icon: Trophy },
      { label: 'Researches', Icon: Workflow },
      { label: 'Simulations', Icon: Layers },
      { label: 'Trading desk', Icon: LayoutDashboard },
    ],
    visual: {
      caption: 'Research variants',
      rows: [
        ['Root', 'Reverse copy, 4 venues'],
        ['Account variants', '6 compared'],
        ['Best net P&L', '+$1,240', 'positive'],
        ['Published', 'Paper run, day 12'],
      ],
    },
  },
  {
    id: 'algo',
    tab: 'Algo Trading',
    Icon: GitBranch,
    title: 'Build a strategy and backtest it on frozen data.',
    body: 'Strategies are versioned compositions of signals, filters, exits and sizing. Backtests run on frozen datasets, and a paper session runs a strategy on live candles without sending an order.',
    points: [
      'Every saved strategy version is immutable',
      'Every run records its dataset checksum and engine revision',
      'Paper sessions on Hyperliquid BTC/USD, with fills priced from the order book',
    ],
    modules: [
      { label: 'Strategies', Icon: GitBranch },
      { label: 'Backtests', Icon: ChartColumn },
      { label: 'Paper trading', Icon: TrendingUp },
      { label: 'Datasets', Icon: Database },
    ],
    visual: {
      caption: 'Backtest run',
      rows: [
        ['Strategy', 'trend-breakout v7'],
        ['Dataset', 'BTC/USDT 1s, frozen'],
        ['Engine revision', 'Recorded'],
        ['Orders sent', 'None', 'positive'],
      ],
    },
  },
  {
    id: 'infra',
    tab: 'Infra',
    Icon: Cpu,
    title: 'The machinery underneath, in plain view.',
    body: 'Event data, market data, the node fleet and the archive each have their own page. Everything is collected once, checked, and kept as files that every chart, replay and backtest reads.',
    points: [
      'Trade records kept as monthly Parquet files, with checked copies on the nodes',
      'A daily off-server archive, tested each week by rebuilding the database from it',
      'One-button upgrades that return to the last release if the new one is unhealthy',
    ],
    modules: [
      { label: 'Event data', Icon: Database },
      { label: 'Nodes', Icon: Cpu },
      { label: 'Archive', Icon: HardDrive },
      { label: 'Nervous system', Icon: Activity },
    ],
    visual: {
      caption: 'Event data · GMX',
      rows: [
        ['Format', 'Parquet, one file a month'],
        ['Copies on nodes', 'Verified', 'positive'],
        ['Off-server archive', 'Daily'],
        ['Restore drill', 'Weekly'],
      ],
    },
  },
  {
    id: 'agents',
    tab: 'AI Agents',
    Icon: Bot,
    title: 'Let an agent do the legwork, inside guardrails you set.',
    body: 'Connect Claude, Codex or any MCP client as a researcher. Agents design and run studies through the same permissions as a person, and anything that touches someone else’s work waits for your approval.',
    points: [
      'Scoped tokens tied to an account and its role',
      'You set the highest model and effort each agent may use',
      'Browser agents learn a workflow from a chat or a recording',
    ],
    modules: [
      { label: 'Research agent', Icon: Terminal },
      { label: 'Knowledge', Icon: BookOpen },
      { label: 'MCP access', Icon: ShieldCheck },
      { label: 'Browser agents', Icon: AppWindow },
    ],
    visual: {
      caption: 'Agent activity',
      rows: [
        ['Token scope', 'research:create'],
        ['Runs started today', '6'],
        ['Waiting on approval', '1'],
        ['Live trading tools', 'None', 'positive'],
      ],
    },
  },
];

export function ProductSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const area = areas[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    };
    let next: number | undefined;
    if (event.key in moves) next = (active + moves[event.key] + areas.length) % areas.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = areas.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="product" className="section product" aria-labelledby="product-title">
      <div className="shell">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">The product</p>
          <h2 id="product-title">Four products. One way of proving an idea.</h2>
          <p className="section-description">
            The same product rail you see in the app: Copy Trading, Algo Trading, the Infra they run
            on, and the AI Agents that work across all three. Each one keeps the evidence behind
            every result.
          </p>
        </div>

        <div className="product-tour" data-reveal>
          <div className="tablist" role="tablist" aria-label="Product areas" onKeyDown={onKeyDown}>
            {areas.map(({ id, tab, Icon }, index) => (
              <button
                key={id}
                ref={(element) => {
                  tabs.current[index] = element;
                }}
                id={`${baseId}-${id}-tab`}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-controls={`${baseId}-${id}-panel`}
                tabIndex={index === active ? 0 : -1}
                className="tab"
                onClick={() => setActive(index)}
              >
                <Icon size={16} aria-hidden="true" />
                {tab}
              </button>
            ))}
          </div>

          <div
            key={area.id}
            id={`${baseId}-${area.id}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-${area.id}-tab`}
            className="tab-panel glass"
          >
            <div className="tab-copy">
              <h3>{area.title}</h3>
              <p>{area.body}</p>
              <ul role="list" className="checklist">
                {area.points.map((point) => (
                  <li key={point}>
                    <Check size={16} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <ul role="list" className="module-chips" aria-label="In the app">
                {area.modules.map(({ label, Icon }) => (
                  <li key={label}>
                    <Icon size={14} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
            <figure className="tab-visual well">
              <figcaption>
                <span>{area.visual.caption}</span>
                <span className="chip">Example</span>
              </figcaption>
              <dl>
                {area.visual.rows.map(([label, value, tone], index) => (
                  <div key={label} style={{ animationDelay: `${index * 70}ms` }}>
                    <dt>{label}</dt>
                    <dd className={tone}>{value}</dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
