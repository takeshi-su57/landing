import { ArrowDown, ArrowUpRight, ChartCandlestick, Orbit, Play, Sun, Waypoints } from 'lucide-react';
import type { ComponentType } from 'react';
import { appUrl } from '../../config/public-site-urls';
import { AvntIcon, GmxIcon, GnsIcon } from '../icons/protocols';
import type { SVGProps } from '../icons/types';
import { AppPreview } from './AppPreview';
import { IceScene } from './Scenery';

const sources: { name: string; detail: string; Icon: ComponentType<SVGProps> }[] = [
  { name: 'Gains Network', detail: 'gTrade', Icon: GnsIcon },
  { name: 'GMX', detail: 'Perpetuals', Icon: GmxIcon },
  { name: 'Avantis', detail: 'Perpetuals', Icon: AvntIcon },
  {
    name: 'Jupiter Perps',
    detail: 'On Solana',
    Icon: (props: SVGProps) => <Orbit {...props} />,
  },
  {
    name: 'GMTrade',
    detail: 'On Solana',
    Icon: (props: SVGProps) => <Waypoints {...props} />,
  },
  {
    name: 'Hyperliquid',
    detail: 'Traders and prices',
    Icon: (props: SVGProps) => <ChartCandlestick {...props} />,
  },
  {
    name: 'Binance',
    detail: 'Market data',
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
      <IceScene />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-badge hero-enter">
            <span className="status-dot" aria-hidden="true" />
            Evidence before capital · research is ice, live capital is fire
          </p>
          <h1 id="hero-title" className="hero-enter">
            <span className="ice-text">Prove it on ice.</span>{' '}
            <span className="fire-text">Then let it trade.</span>
          </h1>
          <p className="hero-description hero-enter">
            LuckyPlans is a private lab that trades its own capital. We find traders on perpetual
            exchanges, replay their history as one account under our own rules, then run the same
            setup on paper against live prices. Real money is the last step, and only a setup that
            held up on paper can take it.
          </p>
          <div className="actions hero-enter">
            <a className="button button-primary button-large" href={appUrl}>
              Sign in <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-outline button-large" href="#pitch">
              <Play size={15} aria-hidden="true" /> Watch the pitch
            </a>
            <a className="button button-outline button-large" href="#product">
              See how it works <ArrowDown size={16} aria-hidden="true" />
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
