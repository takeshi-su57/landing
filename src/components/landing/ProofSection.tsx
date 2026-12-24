import {
  ArrowRight,
  ChartNoAxesCombined,
  ScanSearch,
  SlidersHorizontal,
  Workflow,
} from 'lucide-react';
import { docsUrl } from '../../config/public-site-urls';

const steps = [
  {
    title: 'Pick the leaders',
    body: 'Rank traders by venue, activity and history. Each window chooses its leaders only from what was known before it began.',
    Icon: ScanSearch,
    previewTitle: 'Layer 1 · Selection',
    previewRows: [
      ['Venues', 'gTrade, GMX'],
      ['Chosen from', 'History before the window'],
      ['Leaders a window', 'Top 20'],
    ],
  },
  {
    title: 'Pick the trades',
    body: 'Mirror a leader or take the opposite side, and copy only the trades inside your ranges of collateral, size and leverage.',
    Icon: ChartNoAxesCombined,
    previewTitle: 'Layer 2 · Trades',
    previewRows: [
      ['Direction', 'Reverse copy'],
      ['Leader leverage', '1–25x'],
      ['Leader collateral', '$500 and up'],
    ],
  },
  {
    title: 'Run one account',
    body: 'Replay every copy as one account that shares its money across venues: copy size, exposure limits, and daily loss and drawdown stops.',
    Icon: SlidersHorizontal,
    previewTitle: 'Layer 3 · Account',
    previewRows: [
      ['Starting money', '$10,000'],
      ['Size of each copy', '2% of the account'],
      ['Copies refused', '8'],
    ],
  },
  {
    title: 'Fit the platform',
    body: 'Apply what the execution venue allows: the pair has to exist there, leverage stops at the market’s maximum, and no order is too small to send.',
    Icon: Workflow,
    previewTitle: 'Layer 4 · Platform',
    previewRows: [
      ['Executes on', 'Hyperliquid'],
      ['Leverage', 'Capped at market max'],
      ['Smallest order', '$10'],
    ],
  },
];

export function ProofSection() {
  return (
    <section id="workflow" className="section workflow" aria-labelledby="workflow-title">
      <div className="shell">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">Copy-trading research</p>
          <h2 id="workflow-title">From a trader’s history to an account you could run.</h2>
          <p className="section-description">
            Four layers of rules turn past positions into the result of one follower account.
            Nothing is assumed: each number links back to the trades behind it.
          </p>
        </div>
        <ol className="stage-grid" role="list" aria-label="Research layers">
          {steps.map(({ title, body, Icon, previewTitle, previewRows }, index) => (
            <li
              className="stage-card glass"
              key={title}
              data-reveal
              data-tilt="7"
              style={{ ['--delay' as string]: `${index * 90}ms` }}
            >
              <div className="stage-head">
                <span className="icon-tile">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="stage-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
              <figure className="mini-table well">
                <figcaption>
                  <span>{previewTitle}</span>
                  <span className="mini-label">Example</span>
                </figcaption>
                <dl>
                  {previewRows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </figure>
            </li>
          ))}
        </ol>
        <div className="section-note" data-reveal>
          <p>
            Change a rule and the research keeps both versions as variants in one tree. A replay
            steps through any of them, showing each copy or skip with the state of the account at
            that moment, and closes a position where the exchange would have liquidated it.
          </p>
          <a className="text-link" href={`${docsUrl.replace(/\/$/, '')}/guides/create-simulation`}>
            Read the simulation guide <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
