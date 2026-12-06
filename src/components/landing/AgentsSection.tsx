import {
  Bell,
  BookOpen,
  Bot,
  Check,
  ClipboardCheck,
  Lock,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { useInView } from './motion';

const pillars: { title: string; body: string; Icon: LucideIcon }[] = [
  {
    title: 'Same permissions as a person',
    body: 'What a researcher can do in the UI, an agent can do through MCP when its token carries the permission. A test keeps every API operation mapped to a tool.',
    Icon: ShieldCheck,
  },
  {
    title: 'Own freely, ask for the rest',
    body: 'Agents act at once on research they created. Changing anyone else’s work becomes a request that a person approves, and every call is audited.',
    Icon: Check,
  },
  {
    title: 'A hard boundary',
    body: 'Live trading, wallets and funds, users, tokens and server administration have no tool at all. No token can reach them.',
    Icon: Lock,
  },
  {
    title: 'Knowledge that compounds',
    body: 'Every study, note and verdict lands in a searchable knowledge store. Agents read what earlier rounds learned before they plan the next one, and may write notes of their own.',
    Icon: BookOpen,
  },
  {
    title: 'Verdicts that are checked',
    body: 'Before a study closes, an automatic audit checks that the plan came before the results and the evidence holds. A changed verdict waits for a person to approve it.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Research that runs on its own',
    body: 'Start an unattended session with Claude or Codex, cap the model and effort it may use, watch and steer it in the app, and get progress in Telegram.',
    Icon: Bell,
  },
];

const transcript: { kind: 'call' | 'result' | 'note'; text: string }[] = [
  { kind: 'call', text: 'search_knowledge  "reverse copy R² filter"' },
  { kind: 'result', text: '3 earlier studies · 1 open lead' },
  { kind: 'call', text: 'get_selection_preflight  period=2025-Q1 venue=gains' },
  { kind: 'result', text: '214 eligible traders · node caches ready' },
  { kind: 'call', text: 'create_research  "Reverse copy, R² filter sweep"' },
  { kind: 'result', text: 'research queued · 16 simulations dispatched' },
  {
    kind: 'call',
    text: 'write_knowledge_note  "R² sweep: plan and thresholds"',
  },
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
              studies found, check data coverage, launch researches and record what they learned,
              with the same guardrails as a person on your team.
            </p>
            <details className="disclosure disclosure-dark">
              <summary>Connection details</summary>
              <p>
                Use a Streamable HTTP client and send an issued token as a Bearer credential. Each
                token acts as one LuckyPlan account and never exceeds that account’s role.
              </p>
              <code>https://v0.api.luckyplans.xyz/mcp</code>
            </details>
          </div>

          <div
            ref={terminalRef}
            className="terminal"
            data-running={terminalInView || undefined}
            data-reveal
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
            <li key={title} data-reveal style={{ ['--delay' as string]: `${index * 80}ms` }}>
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
