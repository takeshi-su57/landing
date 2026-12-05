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
    title: 'Find traders',
    body: 'Filter by venue, activity and history. A selection cutoff ranks traders only on what was known at the time.',
    Icon: ScanSearch,
    previewTitle: 'Selection criteria',
    previewRows: [
      ['Venue', 'Gains Network'],
      ['Selection cutoff', 'Sep 30'],
      ['Signal basis', 'Directional PnL'],
    ],
  },
  {
    title: 'Replay the trades',
    body: 'Mirror the leader or take the opposite side. The follower ledger shows the PnL and fees of every trade.',
    Icon: ChartNoAxesCombined,
    previewTitle: 'Follower ledger',
    previewRows: [
      ['Direction', 'Reverse copy'],
      ['Directional PnL', '+$520'],
      ['Modeled fees', '−$140'],
    ],
  },
  {
    title: 'Test portfolio limits',
    body: 'Replay as one account with a bankroll and exposure limits. See which entries are rejected and how drawdown changes.',
    Icon: SlidersHorizontal,
    previewTitle: 'Portfolio replay',
    previewRows: [
      ['Starting bankroll', '$10,000'],
      ['Exposure per market side', '30% of equity'],
      ['Rejected entries', '8'],
    ],
  },
  {
    title: 'Sweep and compare',
    body: 'Run one research across many selection rules and periods, then compare the arms side by side on the same trades.',
    Icon: Workflow,
    previewTitle: 'Research',
    previewRows: [
      ['Selection policies', '4 arms'],
      ['Periods', '2025 Q1, Q2'],
      ['Best arm', 'Ranked by net PnL'],
    ],
  },
];

export function ProofSection() {
  return (
    <section id="workflow" className="section workflow" aria-labelledby="workflow-title">
      <div className="shell">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">Copy-trading workflow</p>
          <h2 id="workflow-title">From trader history to portfolio risk.</h2>
          <p className="section-description">
            Four stages turn a trader’s past positions into follower results under your rules.
            Nothing is assumed: each number links back to the trades behind it.
          </p>
        </div>
        <ol className="stage-grid" role="list" aria-label="Workflow stages">
          {steps.map(({ title, body, Icon, previewTitle, previewRows }, index) => (
            <li
              className="stage-card"
              key={title}
              data-reveal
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
              <figure className="mini-table">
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
            Replays model liquidation from historical price paths, so a position that would have
            been closed by the exchange is closed in the simulation too.
          </p>
          <a className="text-link" href={`${docsUrl.replace(/\/$/, '')}/guides/create-simulation`}>
            Read the simulation guide <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
