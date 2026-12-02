const studySteps = [
  {
    title: 'Save a strategy version',
    body: 'Combine signals, filters, exits, and position sizing. Each saved configuration is immutable.',
  },
  {
    title: 'Compare on training data',
    body: 'The candidate and a baseline run on the same training window on the worker fleet.',
  },
  {
    title: 'Validate once on unseen dates',
    body: 'The frozen candidate runs on dates no earlier study has used. Those dates are then recorded as seen.',
  },
  {
    title: 'Record the verdict and a review',
    body: 'The verdict comes from the thresholds stated at registration. A person or an MCP agent records why the candidate advances or stops.',
  },
  {
    title: 'Paper trade on Hyperliquid',
    body: 'A passing candidate runs on live completed candles under its validated settings. Simulated fills are priced from the public order book.',
  },
];

export function LabNotesSection() {
  return (
    <section id="research" className="research section" aria-labelledby="research-title">
      <div className="shell research-grid">
        <div className="research-copy">
          <p className="eyebrow">Algo trading</p>
          <h2 id="research-title">Validate a strategy before it trades.</h2>
          <p className="section-description">
            Build a strategy from signals, filters, exits, and position sizing, then backtest it on
            frozen BTC and BVIV price datasets. Each run records the strategy version, dataset
            checksum, engine revision, and execution and financing models, so you can reopen the
            equity curve and trade ledger later and trace how they were produced.
          </p>
          <details className="research-details">
            <summary>How the verdict works</summary>
            <p>
              You state every threshold when you register a study. Missing data, too few trades, or
              dates that are not unseen make the result Inconclusive. Drawdown or liquidations above
              your limit fail it, and so does a primary metric that misses your minimum or improves
              too little on the benchmark. Walk-forward and robustness scores are reported as
              diagnostics, not as pass criteria.
            </p>
          </details>
        </div>
        <figure className="study">
          <figcaption>
            <h3>From strategy version to paper session</h3>
            <p>Every step is stored with the evidence behind it.</p>
          </figcaption>
          <ol className="study-steps" role="list" aria-label="Study steps">
            {studySteps.map(({ title, body }, index) => (
              <li key={title}>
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
            Paper trading only. LuckyPlans sends no orders and holds no venue credentials. Live
            execution is still in design.
          </p>
        </figure>
      </div>
    </section>
  );
}
