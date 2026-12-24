import {
  Bell,
  Bot,
  Cpu,
  GitBranch,
  House,
  Layers,
  LayoutDashboard,
  Trophy,
  UserRound,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { motionAllowed } from './motion';
import { FireScene } from './Scenery';
import { StageStrip, stages, type StageId } from './StageStrip';

/* A scaled-down copy of the app shell: a dark rail picks the product, a page
   column lists its pages. The stage strip turns the window from ice to fire,
   as the app does when a live-capital page is open. Same layout, same
   components, same words: only the material changes. */
const rail: { label: string; Icon: LucideIcon; active?: boolean }[] = [
  { label: 'Home', Icon: House },
  { label: 'Copy', Icon: Trophy, active: true },
  { label: 'Algo', Icon: GitBranch },
  { label: 'Infra', Icon: Cpu },
  { label: 'Agents', Icon: Bot },
];

const pages: { label: string; Icon: LucideIcon; stages: StageId[] }[] = [
  { label: 'Leaderboards', Icon: Trophy, stages: [] },
  { label: 'Researches', Icon: Workflow, stages: ['simulation'] },
  { label: 'Simulations', Icon: Layers, stages: [] },
  { label: 'Trading desk', Icon: LayoutDashboard, stages: ['paper', 'live'] },
];

interface Metric {
  label: string;
  value: string;
  tone?: 'positive' | 'negative' | 'molten';
}

interface StageView {
  page: string;
  title: string;
  subtitle: string;
  badge: { label: string; className: string };
  metrics: Metric[];
  chartTitle: string;
  legend: [string, string];
  axis: [number, number];
  primary: number[];
  secondary: number[];
  dates: string[];
  heat?: { label: string; used: number; detail: string };
}

const rules: [string, string][] = [
  ['Direction', 'Reverse copy'],
  ['Size of each copy', '2% of the account'],
  ['Open at once', 'Up to 5 positions'],
  ['Max loss', '$1,500'],
];

const views: Record<StageId, StageView> = {
  simulation: {
    page: 'Researches',
    title: 'Reverse copy, variant B',
    subtitle: 'Oct 1–30 · replayed as one account · after modeled fees',
    badge: { label: 'Completed', className: 'chip chip-success' },
    metrics: [
      { label: 'Net P&L', value: '+$380', tone: 'positive' },
      { label: 'Max drawdown', value: '−4.1%' },
      { label: 'Modeled fees', value: '−$140' },
      { label: 'Copies', value: '48' },
    ],
    chartTitle: 'Account equity',
    legend: ['Follower', 'Leader'],
    axis: [500, -250],
    primary: [
      0, 52, 23, 79, 64, 113, 102, 21, 49, 14, 109, 77, 176, 155, 202, 160, 185, 230, 202, 284, 263,
      313, 284, 341, 311, 401, 350, 377, 353, 380,
    ],
    secondary: [
      0, -17, 24, -9, 16, -36, -21, 58, 19, 32, -42, -21, -73, -58, -101, -73, -86, -143, -111,
      -131, -111, -170, -134, -177, -152, -204, -137, -154, -100, -120,
    ],
    dates: ['Oct 1', 'Oct 10', 'Oct 20', 'Oct 30'],
  },
  paper: {
    page: 'Trading desk',
    title: 'Reverse copy, variant B',
    subtitle: 'Paper run · day 12 · live prices, paper money',
    badge: { label: 'Paper', className: 'chip chip-paper' },
    metrics: [
      { label: 'Net P&L', value: '+$96', tone: 'positive' },
      { label: 'Paper money', value: '$10,096' },
      { label: 'Open copies', value: '3' },
      { label: 'Copies', value: '17' },
    ],
    chartTitle: 'Account equity',
    legend: ['Paper run', 'Simulation'],
    axis: [200, -100],
    primary: [0, 14, -8, 22, 31, 12, 44, 58, 39, 71, 64, 88, 96],
    secondary: [0, 18, 6, 30, 26, 41, 52, 47, 66, 74, 81, 92, 104],
    dates: ['Day 1', 'Day 4', 'Day 8', 'Day 12'],
    heat: { label: 'Max loss used', used: 18, detail: '$270 of $1,500 lost or at risk' },
  },
  live: {
    page: 'Trading desk',
    title: 'Reverse copy, variant B',
    subtitle: 'Real money · day 6 · the same rules as on paper',
    badge: { label: 'Live capital', className: 'chip chip-live' },
    metrics: [
      { label: 'Net P&L', value: '+$41', tone: 'positive' },
      { label: 'Money at work', value: '$1,250', tone: 'molten' },
      { label: 'Open copies', value: '2' },
      { label: 'Copies', value: '9' },
    ],
    chartTitle: 'Account equity',
    legend: ['Live', 'Paper run'],
    axis: [100, -50],
    primary: [0, 9, -6, 12, 28, 19, 41],
    secondary: [0, 11, 4, 17, 24, 30, 38],
    dates: ['Day 1', 'Day 2', 'Day 4', 'Day 6'],
    heat: { label: 'Max loss used', used: 22, detail: '$330 of $1,500 lost or at risk' },
  },
};

const chartWidth = 560;
const chartHeight = 160;

function EquityChart({ view }: { view: StageView }) {
  const [max, min] = view.axis;
  const y = (value: number) => ((max - value) / (max - min)) * chartHeight;
  const linePath = (values: number[]) =>
    values
      .map((value, index) => {
        const x = (index / (values.length - 1)) * chartWidth;
        return `${index ? 'L' : 'M'}${x.toFixed(1)} ${y(value).toFixed(1)}`;
      })
      .join(' ');
  const ticks = [max, max / 2, 0, min];
  const money = (value: number) => `${value < 0 ? '−' : ''}$${Math.abs(value)}`;
  const primaryLine = linePath(view.primary);

  return (
    <div className="equity-chart" aria-hidden="true">
      <div className="chart-axis">
        {ticks.map((tick) => (
          <span key={tick}>{money(tick)}</span>
        ))}
      </div>
      <svg
        className="chart-plot"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="equity-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.26" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((tick) => (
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
          d={`${primaryLine} L${chartWidth} ${y(0)} L0 ${y(0)} Z`}
          fill="url(#equity-area)"
        />
        <path className="chart-leader" d={linePath(view.secondary)} pathLength={1} />
        <path className="chart-follower" d={primaryLine} pathLength={1} />
      </svg>
      <div className="chart-dates">
        {view.dates.map((date) => (
          <span key={date}>{date}</span>
        ))}
      </div>
    </div>
  );
}

export function AppPreview() {
  const [stage, setStage] = useState<StageId>('simulation');
  const [touched, setTouched] = useState(false);
  const figure = useRef<HTMLElement>(null);
  const view = views[stage];
  const live = stage === 'live';

  /* The window is wiped from one world to the other: fire rises from the
     bottom, ice comes down from the top. A plain change where the browser
     has no view transitions, and for reduced motion. */
  const show = useCallback((next: StageId) => {
    const root = document.documentElement;
    if (!motionAllowed() || typeof document.startViewTransition !== 'function') {
      setStage(next);
      return;
    }
    root.dataset.wipe = next === 'live' ? 'fire' : 'ice';
    document.startViewTransition(() => flushSync(() => setStage(next)));
  }, []);

  /* Until someone picks a stage, the preview walks the three by itself while
     it is on screen and the pointer is not on it. */
  useEffect(() => {
    const element = figure.current;
    if (touched || !element || !motionAllowed() || typeof IntersectionObserver === 'undefined')
      return;
    let onScreen = false;
    const observer = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), {
      threshold: 0.5,
    });
    observer.observe(element);
    const timer = window.setInterval(() => {
      if (!onScreen || element.matches(':hover') || document.hidden) return;
      const next = stages[(stages.findIndex(({ id }) => id === stage) + 1) % stages.length].id;
      show(next);
    }, 5200);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [stage, touched, show]);

  const pick = (next: StageId) => {
    setTouched(true);
    show(next);
  };

  return (
    <figure
      ref={figure}
      className="app-preview hero-enter"
      data-stage={stage}
      aria-labelledby="preview-title"
    >
      <div className="preview-stages">
        <p className="preview-hint" id="preview-stages-label">
          One setup, three stages. Pick one:
        </p>
        <StageStrip labelledBy="preview-stages-label" selected={stage} onSelect={pick} />
      </div>
      <div className={live ? 'app-window fire' : 'app-window'} data-tilt="3">
        <div className="app-rail" aria-hidden="true">
          <img
            src={live ? '/brand/logo-fire.svg' : '/brand/logo-white.svg'}
            alt=""
            width="28"
            height="28"
          />
          <ul role="list">
            {rail.map(({ label, Icon, active }) => (
              <li key={label} className={active ? 'is-active' : undefined}>
                <Icon size={15} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <span className="app-rail-foot">
            <Bell size={14} />
            <UserRound size={14} />
          </span>
        </div>
        <div className="app-sidebar" aria-hidden="true">
          <p className="app-sidebar-product">Copy Trading</p>
          <ul role="list">
            {pages.map(({ label, Icon, stages }) => (
              <li key={label} className={stages.includes(stage) ? 'is-active' : undefined}>
                <Icon size={14} />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="app-main backdrop" aria-live={touched ? 'polite' : 'off'}>
          {live ? <FireScene count={8} /> : null}
          <div className="app-body">
            <div className="app-heading">
              <div>
                <figcaption id="preview-title" className="app-title">
                  {view.title}
                </figcaption>
                <p className="app-subtitle">{view.subtitle}</p>
              </div>
              <span className="app-badges">
                <span className="chip">Illustrative data</span>
                <span className={view.badge.className}>{view.badge.label}</span>
              </span>
            </div>
            <dl className="app-metrics">
              {view.metrics.map(({ label, value, tone }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className={tone}>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="app-panels">
              <div className="app-panel glass">
                <div className="app-panel-head">
                  <span>{view.chartTitle}</span>
                  <span className="chart-legend">
                    <span className="legend-follower">{view.legend[0]}</span>
                    <span>{view.legend[1]}</span>
                  </span>
                </div>
                <div className="app-well well" key={stage}>
                  <EquityChart view={view} />
                </div>
              </div>
              <div className="app-panel glass">
                <div className="app-panel-head">
                  <span>Account rules</span>
                </div>
                <dl className="app-rules well">
                  {rules.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                {view.heat ? (
                  <div className="heat-gauge" data-tone={live ? 'live' : 'paper'}>
                    <p>
                      <span>{view.heat.label}</span>
                      <strong>{view.heat.used}%</strong>
                    </p>
                    <div className="heat-track">
                      <div className="heat-fill" style={{ width: `${view.heat.used}%` }} />
                    </div>
                    <small>{view.heat.detail}</small>
                  </div>
                ) : (
                  <p className="app-rules-note">The same rules follow the setup to paper and live.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
