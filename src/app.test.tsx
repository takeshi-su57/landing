import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { App } from './app';

it('orders the sections and links every one from both navigations', () => {
  render(<App />);

  const main = screen.getByRole('main');
  const pitch = within(main).getByRole('region', { name: /which traders would you have followed/i });
  const product = within(main).getByRole('region', { name: /four workspaces/i });
  const workflow = within(main).getByRole('region', { name: /from a trader’s history/i });
  const live = within(main).getByRole('region', { name: /fire is earned on paper/i });
  const research = within(main).getByRole('region', { name: /backtest a strategy/i });
  const agents = within(main).getByRole('region', { name: /research team that never sleeps/i });
  const platform = within(main).getByRole('region', { name: /from on-chain trades/i });

  const order = [pitch, product, workflow, live, research, agents, platform];
  for (let index = 1; index < order.length; index += 1) {
    expect(
      order[index - 1].compareDocumentPosition(order[index]) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  }

  const targets: Record<string, HTMLElement> = {
    Pitch: pitch,
    'The lab': product,
    'Copy trading': workflow,
    'Live capital': live,
    'Algo trading': research,
    'AI agents': agents,
    Platform: platform,
  };
  for (const name of ['Main navigation', 'Footer navigation']) {
    const nav = screen.getByRole('navigation', { name });
    for (const [label, section] of Object.entries(targets)) {
      expect(within(nav).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        `#${section.id}`,
      );
    }
  }
});

it('switches product areas with the tabs and the arrow keys', () => {
  render(<App />);
  const tabs = screen.getByRole('tablist', { name: 'Product areas' });
  const [copy, algo] = within(tabs).getAllByRole('tab');

  expect(copy).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/choose traders/i);

  fireEvent.click(algo);
  expect(algo).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/frozen data/i);

  fireEvent.keyDown(algo, { key: 'ArrowRight' });
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/machinery underneath/i);

  fireEvent.keyDown(algo, { key: 'End' });
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/guardrails/i);

  fireEvent.keyDown(algo, { key: 'Home' });
  expect(copy).toHaveAttribute('aria-selected', 'true');
});

it('outlines the platform without its internals', () => {
  render(<App />);
  const platform = screen.getByRole('region', { name: /from on-chain trades/i });

  const chains = within(platform).getByRole('list', { name: 'Chains read' });
  expect(within(chains).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
    'Arbitrum',
    'Base',
    'Polygon',
    'Avalanche',
    'Solana',
  ]);

  const layers = within(platform).getByRole('list', { name: 'Platform layers' });
  expect(
    within(layers)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent),
  ).toEqual(['Sources', 'Services', 'Controls', 'Workspace']);

  expect(within(layers).getByText('Signer')).toBeInTheDocument();
  expect(within(layers).getByText(/only thing that signs/i)).toBeVisible();

  const records = within(platform).getByRole('group', { name: 'Records' });
  for (const record of ['Trade history', 'Market data', 'Results', 'Backups']) {
    expect(within(records).getByText(record)).toBeInTheDocument();
  }
  const fleet = within(platform).getByRole('group', { name: 'Compute nodes' });
  expect(within(fleet).getByText(/runs in parallel/i)).toBeVisible();
  expect(within(platform).getByText(/restarts on its own/i)).toBeVisible();
});

it('reads as a private lab: no expandable internals, no outside links but the sign-in', () => {
  const { container } = render(<App />);

  expect(container.querySelector('details')).toBeNull();
  expect(container.querySelector('code')).toBeNull();
  expect(container.textContent).not.toMatch(/https?:\/\//);

  const outside = Array.from(container.querySelectorAll('a'))
    .map((link) => link.getAttribute('href') ?? '')
    .filter((href) => !href.startsWith('#') && !href.startsWith('/pitch/'));
  expect(outside.length).toBeGreaterThan(0);
  expect(new Set(outside)).toEqual(new Set(['https://app.luckyplans.xyz']));
  for (const link of screen.getAllByRole('link', { name: /sign in/i })) {
    expect(link).toHaveAttribute('href', 'https://app.luckyplans.xyz');
  }
  expect(screen.queryByRole('link', { name: /docs/i })).not.toBeInTheDocument();
  expect(screen.getAllByText(/trades its own capital/i).length).toBeGreaterThan(0);
});

it('keeps the research and agent safety statements', () => {
  render(<App />);
  const research = screen.getByRole('region', { name: /backtest a strategy/i });
  const steps = within(research).getByRole('list', { name: 'Study steps' });
  expect(within(steps).getAllByRole('listitem')).toHaveLength(3);
  expect(within(research).getByText(/send no orders/i)).toBeVisible();

  const agents = screen.getByRole('region', { name: /research team that never sleeps/i });
  expect(within(agents).getByText(/no agent can trade live/i)).toBeVisible();
  expect(within(agents).getByText(/waiting for a person to approve/i)).toBeInTheDocument();
  expect(within(agents).getByText('Illustrative')).toBeVisible();
});

it('opens and closes the mobile menu', () => {
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
});

it('turns the preview from ice to fire only on the live stage', () => {
  render(<App />);
  const strip = screen.getByRole('group', { name: /one setup, three stages/i });
  const [simulation, paper, live] = within(strip).getAllByRole('button');
  const preview = strip.closest('figure') as HTMLElement;
  const appWindow = preview.querySelector('.app-window') as HTMLElement;

  expect(simulation).toHaveAttribute('aria-pressed', 'true');
  expect(appWindow).not.toHaveClass('fire');
  expect(within(preview).getByText('Completed')).toBeVisible();

  fireEvent.click(paper);
  expect(appWindow).not.toHaveClass('fire');
  expect(within(preview).getByText('Paper')).toBeVisible();
  expect(within(preview).getByText('Max loss used')).toBeVisible();

  fireEvent.click(live);
  expect(live).toHaveAttribute('aria-pressed', 'true');
  expect(appWindow).toHaveClass('fire');
  expect(within(preview).getByText('Live capital')).toBeVisible();
  expect(within(preview).getByText('Money at work')).toBeVisible();
  // The example does not show a profit at every stage.
  expect(within(preview).getByText('−$12')).toHaveClass('negative');
  expect(within(preview).getByText('Illustrative data')).toBeVisible();
});

it('says that live capital is gated and off by default', () => {
  render(<App />);
  const live = screen.getByRole('region', { name: /fire is earned on paper/i });
  expect(live).toHaveClass('fire');

  const stages = within(live).getByRole('list', { name: 'The three stages' });
  expect(
    within(stages)
      .getAllByRole('listitem')
      .map((item) => item.querySelector('strong')?.textContent),
  ).toEqual(['Simulation', 'Paper run', 'Live']);

  const guards = within(live).getByRole('list', { name: 'How live capital is guarded' });
  expect(within(guards).getAllByRole('listitem')).toHaveLength(6);
  expect(within(guards).getByText(/off by default/i)).toBeVisible();
  expect(within(guards).getByText(/match its simulation within a fixed tolerance/i)).toBeVisible();
  expect(within(live).getByText('Illustrative data')).toBeVisible();
  expect(within(live).getByText(/does not show that a strategy\s+makes money/i)).toBeVisible();
  expect(screen.getByText(/can lose all the money/i)).toBeVisible();
});

it('cycles the theme between device, light and dark and keeps the choice', () => {
  // The test environment has no storage: a stand-in with the same calls.
  const kept = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => void kept.set(key, value),
    removeItem: (key: string) => void kept.delete(key),
  });
  render(<App />);
  const root = document.documentElement;

  fireEvent.click(screen.getByRole('button', { name: /theme: same as device/i }));
  expect(root).not.toHaveClass('dark');
  expect(window.localStorage.getItem('theme')).toBe('light');

  fireEvent.click(screen.getByRole('button', { name: /theme: light/i }));
  expect(root).toHaveClass('dark');
  expect(window.localStorage.getItem('theme')).toBe('dark');

  fireEvent.click(screen.getByRole('button', { name: /theme: dark/i }));
  expect(root).not.toHaveClass('dark');
  expect(window.localStorage.getItem('theme')).toBeNull();
  vi.unstubAllGlobals();
});

it('plays the pitch videos with captions and loads nothing before play', () => {
  const play = vi
    .spyOn(HTMLMediaElement.prototype, 'play')
    .mockImplementation(function (this: HTMLMediaElement) {
      fireEvent.play(this);
      return Promise.resolve();
    });
  render(<App />);
  const pitch = screen.getByRole('region', { name: /which traders would you have followed/i });
  const film = () => pitch.querySelector('video') as HTMLVideoElement;

  expect(within(screen.getByRole('main')).getByRole('link', { name: /watch the pitch/i })).toHaveAttribute(
    'href',
    '#pitch',
  );
  expect(film()).toHaveAttribute('preload', 'none');
  expect(film()).toHaveAttribute('poster', '/pitch/pitch-90s.jpg');
  expect(film()).not.toHaveAttribute('controls');
  expect(film().querySelector('source')).toHaveAttribute('src', '/pitch/pitch-90s.mp4');
  expect(film().querySelector('track')).toHaveAttribute('src', '/pitch/pitch-90s.vtt');
  expect(film().querySelector('track')).toHaveAttribute('kind', 'captions');

  fireEvent.click(within(pitch).getByRole('button', { name: /play the product pitch, 1 minute 30 seconds/i }));
  expect(play).toHaveBeenCalledTimes(1);
  expect(film()).toHaveAttribute('controls');
  expect(within(pitch).queryByRole('button', { name: /^play the/i })).not.toBeInTheDocument();

  const cuts = within(pitch).getByRole('group', { name: 'Choose a video' });
  const [short, teaser, long] = within(cuts).getAllByRole('button');
  expect(short).toHaveAttribute('aria-pressed', 'true');

  fireEvent.click(long);
  expect(long).toHaveAttribute('aria-pressed', 'true');
  expect(short).toHaveAttribute('aria-pressed', 'false');
  expect(teaser).toHaveAttribute('aria-pressed', 'false');
  expect(film().querySelector('source')).toHaveAttribute('src', '/pitch/walkthrough-4min.mp4');
  expect(film().querySelector('track')).toHaveAttribute('src', '/pitch/walkthrough-4min.vtt');
  expect(play).toHaveBeenCalledTimes(2);
  expect(within(pitch).getByRole('heading', { level: 3 })).toHaveTextContent('Research walkthrough');

  expect(within(pitch).getByText(/use sample data/i)).toBeVisible();
  play.mockRestore();
});

it('ships a film, a poster and captions for every pitch video', async () => {
  const { existsSync, readFileSync } = await import('node:fs');
  const { resolve } = await import('node:path');
  const { pitchVideos } = await import('./components/landing/PitchSection');
  for (const { id } of pitchVideos) {
    for (const extension of ['mp4', 'jpg', 'vtt']) {
      expect(existsSync(resolve(__dirname, `../public/pitch/${id}.${extension}`)), `${id}.${extension}`).toBe(true);
    }
    expect(readFileSync(resolve(__dirname, `../public/pitch/${id}.vtt`), 'utf8')).toMatch(/^WEBVTT\n/);
  }
});
