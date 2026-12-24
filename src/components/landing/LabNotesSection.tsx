import { useInView } from './motion';

const studySteps = [
  {
    title: 'Save a strategy version',
    body: 'Combine signals, filters, exits and position sizing. Each saved version is immutable.',
  },
  {
    title: 'Backtest on frozen data',
    body: 'Run the version on a dataset that cannot change under it. The run keeps the checksum, the engine revision and the cost models it used.',
  },
  {
    title: 'Paper trade on Hyperliquid',
    body: 'Run the same version on live BTC/USD candles, with fills priced from the public order book.',
  },
];

export function LabNotesSection() {
  const [stepsRef, stepsInView] = useInView<HTMLOListElement>(0.25);

  return (
    <section id="research" className="research section" aria-labelledby="research-title">
      <div className="shell research-grid">
        <div className="research-copy" data-reveal>
          <p className="eyebrow">Algo trading</p>
          <h2 id="research-title">Backtest a strategy before it trades.</h2>
          <p className="section-description">
            Backtest on a one-second BTC/USDT archive checked against the provider’s checksums, and
            on BVIV volatility candles. Each run records the strategy version, dataset checksum,
            engine revision and cost models, so any equity curve can be reopened and traced.
          </p>
        </div>
        <figure className="study glass" data-reveal data-tilt="4">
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
          <p className="study-note">
            Paper trading only. Algo strategies send no orders and hold no venue credentials.
          </p>
        </figure>
      </div>
    </section>
  );
}
