import { Captions, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * The pitch films, served from /public/pitch. Each cut has an MP4, a poster
 * frame and English captions under the same name. Nothing is downloaded until
 * a visitor presses play.
 */
export const pitchVideos = [
  {
    id: 'pitch-90s',
    title: 'Product pitch',
    length: '1:30',
    spoken: '1 minute 30 seconds',
    body: 'The method, one study as an example, the research ledger and the business model.',
  },
  {
    id: 'teaser-30s',
    title: 'Teaser',
    length: '0:30',
    spoken: '30 seconds',
    body: 'The question and the method, in half a minute.',
  },
  {
    id: 'walkthrough-4min',
    title: 'Research walkthrough',
    length: '4:00',
    spoken: '4 minutes',
    body: 'Every step on screen: a ranking set back to a past date, the account replay, exposure limits, choosing again each month, validation and paper trading.',
  },
];

export function PitchSection() {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const video = pitchVideos[active];

  // Called from a click, so the browser lets the film start with its sound.
  const play = () => {
    const playing = player.current?.play();
    playing?.catch(() => undefined);
  };

  const choose = (index: number) => {
    if (index !== active) {
      // The player is rebuilt for the new film; it has to exist before play().
      flushSync(() => {
        setActive(index);
        setStarted(false);
      });
    }
    play();
  };

  return (
    <section id="pitch" className="section pitch" aria-labelledby="pitch-title">
      <div className="shell">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">The pitch</p>
          <h2 id="pitch-title">Six months ago, which traders would you have followed?</h2>
          <p className="section-description">
            LuckyPlans ranks traders on the on-chain history that existed on a past date, replays
            what a follower’s account would have gone through, and tests selection rules with AI
            research agents. Watch it in ninety seconds, or pick a shorter or longer cut.
          </p>
        </div>

        <div className="pitch-stage" data-reveal>
          <figure className="pitch-player glass">
            <div className="pitch-frame">
              <video
                key={video.id}
                ref={player}
                controls={started}
                preload="none"
                playsInline
                poster={`/pitch/${video.id}.jpg`}
                aria-label={`${video.title}, ${video.spoken}`}
                onPlay={() => setStarted(true)}
              >
                <source src={`/pitch/${video.id}.mp4`} type="video/mp4" />
                <track kind="captions" src={`/pitch/${video.id}.vtt`} srcLang="en" label="English" />
                <a href={`/pitch/${video.id}.mp4`}>Download the video (MP4)</a>
              </video>
              {!started && (
                <button
                  type="button"
                  className="pitch-play"
                  aria-label={`Play the ${video.title.toLowerCase()}, ${video.spoken}`}
                  onClick={play}
                >
                  <span aria-hidden="true">
                    <Play size={26} />
                  </span>
                </button>
              )}
            </div>
            <figcaption>
              <div>
                <h3>
                  {video.title} <span className="pitch-length">{video.length}</span>
                </h3>
                <p>{video.body}</p>
              </div>
              <span className="chip">
                <Captions size={13} aria-hidden="true" />
                English captions
              </span>
            </figcaption>
          </figure>

          <div className="pitch-cuts" role="group" aria-label="Choose a video">
            {pitchVideos.map(({ id, title, length, spoken, body }, index) => (
              <button
                key={id}
                type="button"
                className="pitch-cut"
                aria-pressed={index === active}
                onClick={() => choose(index)}
              >
                <span className="pitch-thumb" aria-hidden="true">
                  <img src={`/pitch/${id}.jpg`} alt="" width="1280" height="720" loading="lazy" />
                  <span className="pitch-thumb-length">{length}</span>
                </span>
                <span className="pitch-cut-copy">
                  <strong>
                    {title}
                    <span className="sr-only">, {spoken}</span>
                  </strong>
                  <small>{body}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="pitch-note" data-reveal>
          The product screens in these videos use sample data. The 151 studies registered as of
          December 22, 2026 include stopped studies and rejected ideas: the count measures research
          activity, not results. The walkthrough names three of the six venues we follow. Automated
          execution is a future goal, subject to validation and human review.
        </p>
      </div>
    </section>
  );
}
