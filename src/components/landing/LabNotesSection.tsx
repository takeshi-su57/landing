import { useInView } from './motion';

const studySteps = [
  {
    title: 'Save a strategy version',
    body: 'Combine signals, filters, exits and position sizing. Each saved version is immutable.',
  },
  {
    title: 'Search the training window',
    body: 'An Optuna search tries parameter combinations on training dates and keeps the best trade-offs.',
  },
  {
    title: 'Validate once on unseen dates',
    body: 'The frozen candidate runs against a baseline on dates no earlier study has used. Those dates are then marked as seen.',
  },
  {
    title: 'Record the verdict and a review',
    body: 'The verdict follows the thresholds stated at registration. A person or an MCP agent records why it advances or stops.',
  },
  {
    title: 'Paper trade on Hyperliquid',
    body: 'A passing candidate runs on live candles under its validated settings, with fills priced from the public order book.',
  },
];

export function LabNotesSection() {
  const [stepsRef, stepsInView] = useInView<HTMLOListElement>(0.25);

  return (
    <section id="research" className="research section" aria-labelledby="research-title">
      <div className="shell research-grid">
        <div className="research-copy" data-reveal>
          <p className="eyebrow">Algo trading</p>
          <h2 id="research-title">Validate a strategy before it trades.</h2>
          <p className="section-description">
            Backtest on frozen BTC and BVIV datasets, search parameters on training data, and
            validate the winner once on dates it has never seen. Each run records the strategy
            version, dataset checksum, engine revision and cost models, so any equity curve can be
            reopened and traced.
          </p>
          <details className="disclosure">
            <summary>How the verdict works</summary>
            <p>
              You state every threshold when you register a study. Missing data, too few trades or
              dates that are not unseen make the result Inconclusive. Drawdown or liquidations above
              your limit fail it, and so does a primary metric that misses your minimum or improves
              too little on the benchmark. Walk-forward and robustness scores are reported as
              diagnostics, not as pass criteria.
            </p>
          </details>
        </div>
        <figure className="study" data-reveal>
          <figcaption>
            <h3>From strategy version to paper session</h3>
            <p>Every step is stored with the evidence behind it.</p>
          </figcaption>
          <ol
            ref={stepsRef}
            className="study-steps"
            data-running={stepsInView || undefined}
            role="list"
            aria-label="Study steps"
          >
            {studySteps.map(({ title, body }, index) => (
              <li key={title} style={{ ['--step' as string]: index }}>
                <span className="study-step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h4>{title}</h4>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="study-verdicts" role="list" aria-label="Possible verdicts">
            <li>
              <span className="score pass">Pass</span>
            </li>
            <li>
              <span className="score fail">Fail</span>
            </li>
            <li>
              <span className="score inconclusive">Inconclusive</span>
            </li>
          </ul>
          <p className="study-note">
            Paper trading only. Algo strategies send no orders and hold no venue credentials.
          </p>
        </figure>
      </div>
    </section>
  );
}
