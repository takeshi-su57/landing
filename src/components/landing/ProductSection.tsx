import {
  Activity,
  BookOpen,
  Bot,
  ChartColumn,
  Check,
  Cpu,
  Database,
  Flag,
  GitBranch,
  HardDrive,
  Layers,
  Search,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Trophy,
  UserSearch,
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
    body: 'Leaderboards rank traders on what was known at a cutoff date, so a ranking never leans on the future. Replays show what following them would have done to your account, trade by trade.',
    points: [
      'Mirror a trader or take the opposite side',
      'One-account portfolio replay with bankroll and exposure limits',
      'Share a leaderboard or simulation through an expiring read-only link',
    ],
    modules: [
      { label: 'Leaderboards', Icon: Trophy },
      { label: 'Simulations', Icon: Layers },
      { label: 'Researches', Icon: Workflow },
    ],
    visual: {
      caption: 'Research sweep',
      rows: [
        ['Selection rule', 'Directional PnL, top 20'],
        ['Simulations', '12 completed'],
        ['Best follower net PnL', '+$1,240', 'positive'],
        ['Shared with', 'Read-only link, 7 days'],
      ],
    },
  },
  {
    id: 'algo',
    tab: 'Algo Trading',
    Icon: GitBranch,
    title: 'Build a strategy. Prove it on data it has never seen.',
    body: 'Strategies are versioned compositions of signals, filters, exits and sizing. Backtests run on frozen datasets, parameter searches explore the training window, and a study validates the winner once on unseen dates.',
    points: [
      'Optuna parameter search with a live dashboard',
      'Every run records dataset checksum and engine revision',
      'Paper trading on Hyperliquid with order-book-priced fills',
    ],
    modules: [
      { label: 'Strategies', Icon: GitBranch },
      { label: 'Backtests', Icon: ChartColumn },
      { label: 'Search', Icon: Search },
      { label: 'Studies', Icon: Flag },
      { label: 'Paper trading', Icon: TrendingUp },
      { label: 'Wallet analysis', Icon: UserSearch },
    ],
    visual: {
      caption: 'Study verdict',
      rows: [
        ['Candidate', 'trend-breakout v7'],
        ['Training trials', '400'],
        ['Unseen window', '2025 Q2'],
        ['Verdict', 'Pass', 'positive'],
      ],
    },
  },
  {
    id: 'infra',
    tab: 'Infra',
    Icon: Cpu,
    title: 'The machinery underneath, in plain view.',
    body: 'Market data, the node fleet, storage and the knowledge store each have their own page. Everything is collected once, checked, and kept as files that every chart, replay and backtest reads.',
    points: [
      'Binance spot candles at one-second resolution, checked against provider checksums',
      'Finished runs move to a file archive and reopen on demand',
      'A searchable knowledge store of every study, note and verdict',
    ],
    modules: [
      { label: 'Market data', Icon: Database },
      { label: 'Nodes', Icon: Cpu },
      { label: 'Storage', Icon: HardDrive },
      { label: 'Knowledge', Icon: BookOpen },
      { label: 'Nervous system', Icon: Activity },
    ],
    visual: {
      caption: 'BTC/USDT · 1s',
      rows: [
        ['Coverage', '2022-01 → today'],
        ['Checksums verified', 'All months', 'positive'],
        ['Format', 'Parquet'],
        ['Finished runs', 'Archived as files'],
      ],
    },
  },
  {
    id: 'agents',
    tab: 'Research agent',
    Icon: Bot,
    title: 'Let an agent do the legwork, inside guardrails you set.',
    body: 'Connect Claude, Codex or any MCP client as a researcher. Agents design and run studies through the same permissions as a person, and anything that touches someone else’s work waits for your approval.',
    points: [
      'Scoped tokens tied to an account and its role',
      'You set the highest model and effort each agent may use',
      'Every verdict passes an automatic audit before a study closes',
    ],
    modules: [
      { label: 'Research agent', Icon: Terminal },
      { label: 'MCP access', Icon: ShieldCheck },
      { label: 'Knowledge', Icon: BookOpen },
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
          <h2 id="product-title">Three products. One way of proving an idea.</h2>
          <p className="section-description">
            The same product rail you see in the app: Copy Trading, Algo Trading, the Infra they run
            on, and a research agent that works across all three. Each one stores the evidence
            behind every result.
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
            className="tab-panel"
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
            <figure className="tab-visual">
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
