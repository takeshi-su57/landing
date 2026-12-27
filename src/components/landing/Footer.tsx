import { ArrowUpRight } from 'lucide-react';
import { appUrl, docsUrl } from '../../config/public-site-urls';
import { sectionLinks } from './Navbar';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="shell">
        <div className="footer-cta" data-reveal>
          <div>
            <p className="eyebrow eyebrow-mint">Start with one trader</p>
            <h2>Start on ice.</h2>
            <p>Pick a trader, a date range and a rule you want to test. Nothing can be lost in research, and the evidence decides what comes next.</p>
          </div>
          <div className="actions">
            <a className="button button-mint button-large" href={appUrl}>
              Open app <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-ghost-dark button-large" href={docsUrl}>
              Read the docs
            </a>
          </div>
        </div>
        <div className="footer-content">
          <a className="brand" href="#top" aria-label="LuckyPlans home">
            <img src="/brand/logo-horizontal-dark.svg" alt="" width="144" height="40" />
          </a>
          <nav aria-label="Footer navigation">
            {sectionLinks.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href={docsUrl}>Docs</a>
          </nav>
        </div>
        <p className="footer-legal">
          LuckyPlans is research, simulation and paper-trading software. Its real-money copy engine
          stays off until the owner of a deployment turns it on. Results are historical, simulated
          or on paper, are not investment advice, and do not predict future returns. Trading
          perpetual futures can lose all the money in an account.
        </p>
      </div>
    </footer>
  );
}
