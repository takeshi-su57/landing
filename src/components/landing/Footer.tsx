import { ArrowUpRight, Play } from 'lucide-react';
import { appUrl } from '../../config/public-site-urls';
import { sectionLinks } from './Navbar';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="shell">
        <div className="footer-cta" data-reveal>
          <div>
            <p className="eyebrow eyebrow-mint">Evidence before capital</p>
            <h2>Proved on ice first.</h2>
            <p>
              LuckyPlans trades its own capital. Nothing can be lost in research, and the evidence
              decides what goes on to paper and then to real money.
            </p>
          </div>
          <div className="actions">
            <a className="button button-mint button-large" href={appUrl}>
              Sign in <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-ghost-dark button-large" href="#pitch">
              <Play size={15} aria-hidden="true" /> Watch the pitch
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
          </nav>
        </div>
        <p className="footer-legal">
          LuckyPlans is a private research lab that trades its own capital. Nothing on this page is
          an offer or investment advice. Real-money trading stays off until its owner turns it on.
          Results shown are historical, simulated or on paper, and do not predict future returns.
          Trading perpetual futures can lose all the money in an account.
        </p>
      </div>
    </footer>
  );
}
