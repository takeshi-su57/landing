import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { appUrl, docsUrl } from '../../config/public-site-urls';

export const sectionLinks = [
  { href: '#product', label: 'Product' },
  { href: '#workflow', label: 'Copy trading' },
  { href: '#live', label: 'Live capital' },
  { href: '#research', label: 'Algo trading' },
  { href: '#agents', label: 'AI agents' },
  { href: '#platform', label: 'Platform' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="LuckyPlan home">
          <img src="/brand/logo-horizontal.svg" alt="" width="125" height="40" />
        </a>
        <div id="nav-sections" className={open ? 'nav-sections is-open' : 'nav-sections'}>
          {sectionLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
          <a href={docsUrl} onClick={close}>
            Docs
          </a>
        </div>
        <div className="nav-end">
          <a className="button button-primary nav-cta" href={appUrl}>
            Open app <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-sections"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
