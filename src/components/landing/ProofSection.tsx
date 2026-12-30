import {
  ChartNoAxesCombined,
  ScanSearch,
  SlidersHorizontal,
  Workflow,
} from 'lucide-react';

const steps = [
  {
    title: 'Pick the leaders',
    body: 'Rank traders by venue, activity and history. Each window chooses its leaders only from what was known before it began.',
    Icon: ScanSearch,
    previewTitle: 'Layer 1 · Selection',
    previewRows: [
      ['Venues', 'One or several'],
      ['Chosen from', 'History before the window'],
      ['Chosen again', 'Every window'],
    ],
  },
  {
    title: 'Pick the trades',
    body: 'Decide which of a leader’s trades are copied, by ranges such as size and leverage.',
    Icon: ChartNoAxesCombined,
    previewTitle: 'Layer 2 · Trades',
    previewRows: [
      ['Direction', 'Mirror'],
      ['Leverage', 'Inside a set range'],
      ['Trade size', 'Above a set minimum'],
    ],
  },
  {
    title: 'Run one account',
    body: 'Replay every copy as one account that shares its money across venues, with a copy size, exposure limits and loss stops.',
    Icon: SlidersHorizontal,
    previewTitle: 'Layer 3 · Account',
    previewRows: [
      ['Starting money', '$10,000'],
      ['Size of each copy', 'A fixed share'],
      ['Copies refused', '8'],
    ],
  },
  {
    title: 'Fit the platform',
    body: 'Apply what the execution venue allows: the pair has to exist there, leverage stops at the market’s maximum, and no order is too small to send.',
    Icon: Workflow,
    previewTitle: 'Layer 4 · Platform',
    previewRows: [
      ['Pair', 'Must exist on the venue'],
      ['Leverage', 'Capped at market max'],
      ['Smallest order', 'The venue’s minimum'],
    ],
  },
];

export function ProofSection() {
  return (
    <section id="workflow" className="section workflow" aria-labelledby="workflow-title">
      <div className="shell">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">Copy-trading research</p>
          <h2 id="workflow-title">From a trader’s history to an account we could run.</h2>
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
        </div>
      </div>
    </section>
  );
}
