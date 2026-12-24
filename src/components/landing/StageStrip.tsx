import { ChevronRight, Flame, FlaskConical, ScrollText, type LucideIcon } from 'lucide-react';
import { Fragment } from 'react';

export type StageId = 'simulation' | 'paper' | 'live';

export const stages: { id: StageId; name: string; detail: string; Icon: LucideIcon }[] = [
  { id: 'simulation', name: 'Simulation', detail: 'History, replayed', Icon: FlaskConical },
  { id: 'paper', name: 'Paper run', detail: 'Live prices, paper money', Icon: ScrollText },
  { id: 'live', name: 'Live', detail: 'Real money, same rules', Icon: Flame },
];

/* The path from ice to fire, as the app draws it: Simulation and Paper run
   are ice cubes, Live is coal until it is reached and molten once it is.
   With `onSelect` the tiles are buttons; without it the strip is a list and
   Live is molten. */
export function StageStrip({
  labelledBy,
  selected,
  onSelect,
}: {
  labelledBy: string;
  selected?: StageId;
  onSelect?: (stage: StageId) => void;
}) {
  const material = (id: StageId) =>
    id !== 'live'
      ? 'stage-tile'
      : !onSelect || selected === 'live'
        ? 'stage-tile stage-tile-live'
        : 'stage-tile stage-tile-coal';

  const body = (name: string, detail: string, Icon: LucideIcon) => (
    <>
      <Icon size={16} aria-hidden="true" />
      <span>
        <strong>{name}</strong>
        <small>{detail}</small>
      </span>
    </>
  );

  if (!onSelect) {
    return (
      <ol className="stage-strip" role="list" aria-labelledby={labelledBy}>
        {stages.map(({ id, name, detail, Icon }, index) => (
          <Fragment key={id}>
            {index ? (
              <li className="stage-link" aria-hidden="true">
                <ChevronRight size={14} />
              </li>
            ) : null}
            <li className={material(id)}>{body(name, detail, Icon)}</li>
          </Fragment>
        ))}
      </ol>
    );
  }

  return (
    <div className="stage-strip" role="group" aria-labelledby={labelledBy}>
      {stages.map(({ id, name, detail, Icon }, index) => (
        <Fragment key={id}>
          {index ? (
            <span className="stage-link" aria-hidden="true">
              <ChevronRight size={14} />
            </span>
          ) : null}
          <button
            type="button"
            className={material(id)}
            aria-pressed={selected === id}
            onClick={() => onSelect(id)}
          >
            {body(name, detail, Icon)}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
