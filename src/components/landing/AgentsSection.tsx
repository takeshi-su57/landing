import {
  BookOpen,
  Bot,
  Check,
  ClipboardCheck,
  Eye,
  Lock,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { useInView } from './motion';

const pillars: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: 'Same permissions as a person',
    body: 'An agent can do only what the researcher it acts for is allowed to do. Its access never exceeds that person’s role.',
    Icon: ShieldCheck,
  },
  {
    title: 'Own freely, ask for the rest',
    body: 'Agents act at once on research they created. Changing anyone else’s work becomes a request that a person approves.',
    Icon: Check,
  },
  {
    title: 'A hard boundary',
    body: 'No agent can trade live, move funds, manage users or administer servers. Putting a setup on paper or on real money is a person’s decision.',
    Icon: Lock,
  },
  {
    title: 'Knowledge that compounds',
    body: 'Every study, note and verdict lands in a searchable knowledge store. Agents read what earlier rounds learned before they plan the next one, and may write notes of their own.',
    Icon: BookOpen,
  },
  {
    title: 'Verdicts a person approves',
    body: 'An agent can only propose a verdict; it waits for a person. A study can be repeated blind, without sight of the earlier conclusions.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Watched and steered',
    body: 'A researcher can watch an agent session as it runs and steer it, and caps the model and effort each agent may use.',
    Icon: Eye,
  },
];

const transcript: { kind: 'call' | 'result' | 'note'; text: string }[] = [
  { kind: 'call', text: 'Search earlier studies: “ranking window length”' },
  { kind: 'result', text: '3 earlier studies · 1 open lead' },
  { kind: 'call', text: 'Check data coverage for the study period' },
  { kind: 'result', text: 'coverage complete' },
  { kind: 'call', text: 'Launch study: two ranking windows, same dates' },
  { kind: 'result', text: 'study queued · simulations started' },
  { kind: 'call', text: 'Compare account variants A and B' },
  { kind: 'result', text: 'both variants replayed · comparison ready' },
  { kind: 'note', text: 'Verdict proposed → waiting for a person to approve' },
];

export function AgentsSection() {
  const [terminalRef, terminalInView] = useInView<HTMLDivElement>(0.35);

  return (
    <section id="agents" className="agents section" aria-labelledby="agents-title">
      <div className="agents-backdrop" aria-hidden="true" />
      <div className="shell">
        <div className="agents-grid">
          <div className="agents-copy" data-reveal>
            <p className="eyebrow eyebrow-mint">AI agents</p>
            <h2 id="agents-title">A research team that never sleeps.</h2>
            <p className="section-description">
              AI research agents work alongside our researchers. They look up what earlier studies
              found, check data coverage, launch studies, compare account variants and record what
              they learned, inside the same guardrails as a person on the team.
            </p>
          </div>

          <div
            ref={terminalRef}
            className="terminal"
            data-running={terminalInView || undefined}
            data-reveal
            data-tilt="4"
          >
            <div className="terminal-bar">
              <span className="terminal-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="terminal-title">
                <Terminal size={14} aria-hidden="true" /> Research agent session
              </span>
              <span className="chip chip-dark">Illustrative</span>
            </div>
            <ol className="terminal-body" role="list" aria-label="Example agent session">
              {transcript.map(({ kind, text }, index) => (
                <li
                  key={text}
                  className={`terminal-line terminal-${kind}`}
                  style={{ ['--line' as string]: index }}
                >
                  {kind === 'call' ? (
                    <Bot size={14} aria-hidden="true" />
                  ) : kind === 'note' ? (
                    <Lock size={14} aria-hidden="true" />
                  ) : (
                    <span className="terminal-arrow" aria-hidden="true">
                      ↳
                    </span>
                  )}
                  <span>{text}</span>
                </li>
              ))}
              <li
                className="terminal-line terminal-cursor"
                aria-hidden="true"
                style={{ ['--line' as string]: transcript.length }}
              >
                <span className="cursor" />
              </li>
            </ol>
          </div>
        </div>

        <ul className="pillars" role="list">
          {pillars.map(({ title, body, Icon }, index) => (
            <li key={title} data-reveal data-tilt="6" style={{ ['--delay' as string]: `${index * 80}ms` }}>
              <span className="icon-tile icon-tile-dark">
                <Icon size={18} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
