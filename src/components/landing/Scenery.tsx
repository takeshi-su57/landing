import type { CSSProperties } from 'react';

const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* Ice: two sheets of shards and a few crystals turning slowly at different
   depths. They drift with the pointer (motion.tsx, usePointerDepth). */
const crystals = [
  { x: '7%', y: '19%', size: 54, depth: 0.9, time: 17, turn: 28 },
  { x: '88%', y: '34%', size: 38, depth: 0.5, time: 22, turn: -36 },
  { x: '16%', y: '56%', size: 26, depth: 0.35, time: 19, turn: 44 },
  { x: '80%', y: '70%', size: 62, depth: 1, time: 24, turn: -22 },
  { x: '29%', y: '9%', size: 20, depth: 0.25, time: 15, turn: 52 },
  { x: '69%', y: '13%', size: 30, depth: 0.6, time: 21, turn: -40 },
];

export function IceScene() {
  return (
    <div className="scene scene-ice" aria-hidden="true">
      <span className="shard-sheet shard-sheet-top" />
      <span className="shard-sheet shard-sheet-bottom" />
      {crystals.map(({ x, y, size, depth, time, turn }) => (
        <span
          key={x}
          className="crystal"
          style={vars({
            left: x,
            top: y,
            '--size': `${size}px`,
            '--depth': depth,
            '--time': `${time}s`,
            '--turn': `${turn}deg`,
          })}
        />
      ))}
    </div>
  );
}

/* Fire: flames along the bottom and embers rising from them. The positions
   are fixed, not random, so the page renders the same every time. */
const embers = Array.from({ length: 18 }, (_, index) => ({
  x: (index * 53 + 7) % 100,
  size: 3 + ((index * 7) % 5),
  time: 7 + ((index * 5) % 7),
  delay: -((index * 13) % 11),
  drift: ((index * 37) % 120) - 60,
}));

export function FireScene({ count = embers.length }: { count?: number }) {
  return (
    <>
      <div className="scene scene-flames" aria-hidden="true" />
      <div className="scene scene-embers" aria-hidden="true">
        {embers.slice(0, count).map(({ x, size, time, delay, drift }) => (
          <span
            key={x}
            className="ember"
            style={vars({
              left: `${x}%`,
              '--size': `${size}px`,
              '--time': `${time}s`,
              '--delay': `${delay}s`,
              '--drift': `${drift}px`,
            })}
          />
        ))}
      </div>
    </>
  );
}
