import { ArrowDown, ArrowUpRight, ChartCandlestick, Orbit, Sun } from 'lucide-react';
import type { ComponentType } from 'react';
import { appUrl } from '../../config/public-site-urls';
import { AvntIcon, GmxIcon, GnsIcon } from '../icons/protocols';
import type { SVGProps } from '../icons/types';
import { AppPreview } from './AppPreview';

const sources: { name: string; detail: string; Icon: ComponentType<SVGProps> }[] = [
  { name: 'Gains Network', detail: 'gTrade v6–v10', Icon: GnsIcon },
  { name: 'GMX', detail: 'v1 and v2', Icon: GmxIcon },
  { name: 'Avantis', detail: 'v1 and v2', Icon: AvntIcon },
  {
    name: 'Jupiter Perps',
    detail: 'Daily ingest',
    Icon: (props: SVGProps) => <Orbit {...props} />,
  },
  {
    name: 'Hyperliquid',
    detail: 'Paper trading',
    Icon: (props: SVGProps) => <ChartCandlestick {...props} />,
  },
  {
    name: 'Binance',
    detail: '1-second archive',
    Icon: (props: SVGProps) => <Sun {...props} />,
  },
];

function SourceList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul role="list" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : 'Data sources'}>
      {sources.map(({ name, detail, Icon }) => (
        <li key={name}>
          <Icon size={20} aria-hidden="true" />
          <span>
            <strong>{name}</strong>
            <small>{detail}</small>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-badge hero-enter">
            <span className="status-dot" aria-hidden="true" />
            Evidence before capital · Copy Trading, Algo Trading and Infra
          </p>
          <h1 id="hero-title" className="hero-enter">
            Test every trade <span>before you copy it.</span>
          </h1>
          <p className="hero-description hero-enter">
            Find traders on decentralized perpetual exchanges, replay their history under your own
            rules, and validate strategies on dates they have never seen. Three products share one
            evidence trail, and a research agent can do the legwork for you.
          </p>
          <div className="actions hero-enter">
            <a className="button button-primary button-large" href={appUrl}>
              Open app <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-outline button-large" href="#product">
              Explore the product <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <AppPreview />
      </div>
      <div className="sources" aria-labelledby="sources-title">
        <div className="sources-rule" aria-hidden="true" />
        <p className="sources-title" id="sources-title">
          Trade events and market data from the venues traders use
        </p>
        <div className="marquee">
          <div className="marquee-track">
            <SourceList />
            <SourceList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
