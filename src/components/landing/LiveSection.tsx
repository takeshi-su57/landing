import {
  ClipboardCheck,
  Gauge,
  KeyRound,
  Power,
  Scale,
  Split,
  type LucideIcon,
} from 'lucide-react';
import { CountUp } from './motion';
import { FireScene } from './Scenery';
import { StageStrip } from './StageStrip';

const guards: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: 'Paper has to pass first',
    body: 'Before a setup can trade real money for a venue’s leaders, a paper window of that setup must have picked the same leaders, copied every simulated trade, and finished within 25% of the simulated result or 1% of the account.',
    Icon: ClipboardCheck,
  },
  {
    title: 'A max loss, checked on every order',
    body: 'A real-money account cannot be published without a max loss. Open positions count as fully lost, and an order that would pass the limit is not sent.',
    Icon: Gauge,
  },
  {
    title: 'The same rules at every stage',
    body: 'The account rules that shaped the simulation follow the setup to paper and to live. A plan can watch them first, recording what they would have done, before it enforces them.',
    Icon: Scale,
  },
  {
    title: 'Keys stay in a vault',
    body: 'Wallet keys are encrypted inside a separate vault process, the only thing that signs. It builds each transaction itself and refuses one that does not match its rules.',
    Icon: KeyRound,
  },
  {
    title: 'Paper and real never mix',
    body: 'Paper wallets sign only for virtual networks and real wallets only for real ones. Paper money is blue in the app, real money is ember, and neither ever wears the other’s colour.',
    Icon: Split,
  },
  {
    title: 'Off until someone turns it on',
    body: 'Real-money trading is off by default, behind the owner’s switches, venue by venue. With the switch off, a new open is recorded and not sent; closes still go through.',
    Icon: Power,
  },
];

const stageNotes = [
  {
    name: 'Simulation',
    body: 'A node replays the leaders’ recorded trades under your four layers of rules. Nothing can be lost here.',
  },
  {
    name: 'Paper run',
    body: 'The finished variant follows the same leaders as they trade, in one account of paper money. Orders fill on a paper twin of Hyperliquid at real prices, and each closed window is checked against a fresh simulation.',
  },
  {
    name: 'Live',
    body: 'The same machinery with a real account and the owner’s own wallets. The whole app turns to fire while a live page is open, so real money is never mistaken for research.',
  },
];

export function LiveSection() {
  return (
    <section id="live" className="section live fire backdrop" aria-labelledby="live-title">
      <FireScene />
      <div className="shell">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">Live capital</p>
          <h2 id="live-title">Fire is earned on paper.</h2>
          <p className="section-description">
            Research is ice: nothing in it can lose money. Live capital is fire, and the step
            between them is marked. A setup walks three stages, in order, and each one is checked
            against the one before.
          </p>
        </div>

        <div className="path glass" data-reveal>
          <p className="sr-only" id="path-label">
            The three stages
          </p>
          <StageStrip labelledBy="path-label" />
          <ol className="path-notes" role="list" aria-label="What happens at each stage">
            {stageNotes.map(({ name, body }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="live-grid">
          <figure className="live-plan glass" data-reveal data-tilt="5">
            <figcaption>
              <span>A real-money plan</span>
              <span className="chip">Illustrative data</span>
            </figcaption>
            <div className="live-plan-body well">
              <div className="money-at-work">
                <p>Money at work</p>
                <strong className="molten">
                  <CountUp value={1250} prefix="$" />
                </strong>
                <small>Real money held in open copies now</small>
              </div>
              <div className="heat-gauge" data-tone="live">
                <p>
                  <span>Max loss used</span>
                  <strong>22%</strong>
                </p>
                <div className="heat-track">
                  <div className="heat-fill" style={{ width: '22%' }} />
                </div>
                <small>$330 of $1,500 lost or at risk</small>
              </div>
              <dl className="app-rules">
                <div>
                  <dt>Came from</dt>
                  <dd>Paper run, 2 windows passed</dd>
                </div>
                <div>
                  <dt>Account rules</dt>
                  <dd>Enforcing</dd>
                </div>
                <div>
                  <dt>Net P&amp;L</dt>
                  <dd className="positive">+$41</dd>
                </div>
              </dl>
            </div>
          </figure>

          <ul className="guards" role="list" aria-label="How live capital is guarded">
            {guards.map(({ title, body, Icon }, index) => (
              <li
                key={title}
                className="glass"
                data-reveal
                data-tilt="6"
                style={{ ['--delay' as string]: `${index * 70}ms` }}
              >
                <span className="icon-tile">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="live-note" data-reveal>
          Passing on paper shows that paper tracks the simulation. It does not show that a strategy
          makes money, and no result here predicts a future one.
        </p>
      </div>
    </section>
  );
}
