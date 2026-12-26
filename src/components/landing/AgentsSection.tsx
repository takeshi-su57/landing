import {
  BookOpen,
  Bot,
  Check,
  ClipboardCheck,
  Lock,
  MousePointerClick,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { useInView } from './motion';

const pillars: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: 'Same permissions as a person',
    body: 'What a researcher can do in the app, an agent can do through MCP when its token carries the permission. A token never exceeds the role of the account it acts as.',
    Icon: ShieldCheck,
  },
  {
    title: 'Own freely, ask for the rest',
    body: 'Agents act at once on research they created. Changing anyone else’s work becomes a request that a person approves.',
    Icon: Check,
  },
  {
    title: 'A hard boundary',
    body: 'No tool can trade live, move funds, manage users or administer servers. Publishing a setup to paper or to real money is a person’s decision.',
    Icon: Lock,
  },
  {
    title: 'Knowledge that compounds',
    body: 'Every study, note and verdict lands in a searchable knowledge store. Agents read what earlier rounds learned before they plan the next one, and may write notes of their own.',
    Icon: BookOpen,
  },
  {
    title: 'Verdicts a person approves',
    body: 'An agent can only propose a verdict; it waits for a person. A clean-room session can repeat a study without seeing the earlier conclusions.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Beyond the API',
    body: 'Teach a browser agent a workflow in a chat or by recording it, and it repeats the steps in a browser whose owner allowed control. A desktop app does the same outside the browser.',
    Icon: MousePointerClick,
  },
];

const transcript: { kind: 'call' | 'result' | 'note'; text: string }[] = [
  { kind: 'call', text: 'search_knowledge  "reverse copy leverage cap"' },
  { kind: 'result', text: '3 earlier studies · 1 open lead' },
  { kind: 'call', text: 'validate_research_config  venues=gmx,gns period=2025-Q1' },
  { kind: 'result', text: 'config valid · event coverage complete' },
  { kind: 'call', text: 'create_research  "Reverse copy, leverage cap sweep"' },
  { kind: 'result', text: 'research queued · 16 simulations dispatched' },
  { kind: 'call', text: 'evaluate_account_rules  variant=B copy_size=2%' },
  { kind: 'result', text: 'account variant ready · max drawdown −4.1%' },
  { kind: 'note', text: 'propose_study_verdict → waiting for owner approval' },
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
            <h2 id="agents-title">Your research team never sleeps.</h2>
            <p className="section-description">
              Connect any Model Context Protocol client as a researcher. Agents look up what earlier
              studies found, check data coverage, launch researches, compare account variants and
              record what they learned, with the same guardrails as a person on your team.
            </p>
            <details className="disclosure disclosure-dark">
              <summary>Connection details</summary>
              <p>
                Use a Streamable HTTP client and send an issued token as a Bearer credential. Each
                token acts as one LuckyPlans account and never exceeds that account’s role.
              </p>
              <code>https://v0.api.luckyplans.xyz/mcp</code>
            </details>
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
