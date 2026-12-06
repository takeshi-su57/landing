import {
  Bot,
  ChevronRight,
  Cpu,
  GitBranch,
  House,
  Layers,
  Trophy,
  UserRound,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

/* The app shell since the product split: a dark rail picks the product,
   a page column lists that product's pages. */
const rail: { label: string; Icon: LucideIcon; active?: boolean }[] = [
  { label: 'Home', Icon: House },
  { label: 'Copy Trading', Icon: Trophy, active: true },
  { label: 'Algo Trading', Icon: GitBranch },
  { label: 'Infra', Icon: Cpu },
  { label: 'Research agent', Icon: Bot },
];

const pages: { label: string; Icon: LucideIcon; active?: boolean }[] = [
  { label: 'Leaderboards', Icon: Trophy },
  { label: 'Simulations', Icon: Layers, active: true },
  { label: 'Researches', Icon: Workflow },
];

const metrics = [
  { label: 'Follower net PnL', value: '+$380', tone: 'positive' },
  { label: 'Directional PnL', value: '+$520' },
  { label: 'Modeled fees', value: '−$140' },
  { label: 'Follower trades', value: '48' },
];

const limits = [
  ['Direction', 'Reverse copy'],
  ['Starting bankroll', '$10,000'],
  ['Exposure per market side', '30% of equity'],
  ['Rejected entries', '8'],
];

const chartWidth = 560;
const chartHeight = 160;
const chartMax = 500;
const chartMin = -250;
const follower = [
  0, 52, 23, 79, 64, 113, 102, 21, 49, 14, 109, 77, 176, 155, 202, 160, 185, 230, 202, 284, 263,
  313, 284, 341, 311, 401, 350, 377, 353, 380,
];
const leader = [
  0, -17, 24, -9, 16, -36, -21, 58, 19, 32, -42, -21, -73, -58, -101, -73, -86, -143, -111, -131,
  -111, -170, -134, -177, -152, -204, -137, -154, -100, -120,
];

const y = (value: number) => ((chartMax - value) / (chartMax - chartMin)) * chartHeight;
const linePath = (values: number[]) =>
  values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * chartWidth;
      return `${index ? 'L' : 'M'}${x.toFixed(1)} ${y(value).toFixed(1)}`;
    })
    .join(' ');

function EquityChart() {
  const followerLine = linePath(follower);
  return (
    <div className="equity-chart" aria-hidden="true">
      <div className="chart-axis">
        <span>$500</span>
        <span>$250</span>
        <span>$0</span>
        <span>−$250</span>
      </div>
      <svg
        className="chart-plot"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="follower-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#34d399" stopOpacity="0.28" />
            <stop offset="1" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[500, 250, 0, -250].map((tick) => (
          <line
            key={tick}
            className={tick === 0 ? 'chart-zero' : 'chart-gridline'}
            x1="0"
            x2={chartWidth}
            y1={y(tick)}
            y2={y(tick)}
          />
        ))}
        <path
          className="chart-area"
          d={`${followerLine} L${chartWidth} ${y(0)} L0 ${y(0)} Z`}
          fill="url(#follower-area)"
        />
        <path className="chart-leader" d={linePath(leader)} pathLength={1} />
        <path className="chart-follower" d={followerLine} pathLength={1} />
      </svg>
      <div className="chart-dates">
        <span>Oct 1</span>
        <span>Oct 10</span>
        <span>Oct 20</span>
        <span>Oct 30</span>
      </div>
    </div>
  );
}

export function AppPreview() {
  return (
    <figure className="app-preview hero-enter" aria-labelledby="preview-title">
      <div className="app-window">
        <div className="app-rail" aria-hidden="true">
          <img src="/brand/logo-white.svg" alt="" width="28" height="28" />
          <ul role="list">
            {rail.map(({ label, Icon, active }) => (
              <li key={label} className={active ? 'is-active' : undefined}>
                <Icon size={15} />
                <span>{label.split(' ')[0]}</span>
              </li>
            ))}
          </ul>
          <span className="app-rail-account">
            <UserRound size={14} />
          </span>
        </div>
        <div className="app-sidebar" aria-hidden="true">
          <p className="app-sidebar-product">Copy Trading</p>
          <ul role="list">
            {pages.map(({ label, Icon, active }) => (
              <li key={label} className={active ? 'is-active' : undefined}>
                <Icon size={14} />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="app-main">
          <div className="app-topbar">
            <p className="app-breadcrumb">
              <span>Copy Trading</span>
              <ChevronRight size={13} aria-hidden="true" />
              <span>Simulations</span>
            </p>
            <span className="chip">Illustrative data</span>
          </div>
          <div className="app-body">
            <div className="app-heading">
              <div>
                <figcaption id="preview-title" className="app-title">
                  Reverse-copy backtest
                </figcaption>
                <p className="app-subtitle">Oct 1–30 · Realized PnL after modeled fees</p>
              </div>
              <span className="chip chip-success">Completed</span>
            </div>
            <dl className="app-metrics">
              {metrics.map(({ label, value, tone }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className={tone}>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="app-panels">
              <div className="app-panel">
                <div className="app-panel-head">
                  <span>Equity curve</span>
                  <span className="chart-legend">
                    <span className="legend-follower">Follower</span>
                    <span>Leader</span>
                  </span>
                </div>
                <EquityChart />
              </div>
              <div className="app-panel">
                <div className="app-panel-head">
                  <span>Follower rules</span>
                </div>
                <dl className="app-rules">
                  {limits.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
