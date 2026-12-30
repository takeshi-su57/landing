import { useInView } from './motion';

const studySteps = [
  {
    title: 'Save a strategy version',
    body: 'Combine signals, filters, exits and position sizing. Each saved version is immutable.',
  },
  {
    title: 'Backtest on frozen data',
    body: 'Run the version on a dataset that cannot change under it. The run records exactly which data and which engine it used.',
  },
  {
    title: 'Paper trade on live data',
    body: 'Run the same version on live market data, with simulated fills and no order sent.',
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
            We backtest on high-resolution market data, checked before anything reads it. Each run
            records the strategy version, the dataset and the engine revision it used, so any
            equity curve can be reopened and traced.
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
