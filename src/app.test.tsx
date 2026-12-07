import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { App } from './app';

it('orders the sections and links every one from both navigations', () => {
  render(<App />);

  const main = screen.getByRole('main');
  const product = within(main).getByRole('region', { name: /three products/i });
  const workflow = within(main).getByRole('region', { name: /from trader history/i });
  const research = within(main).getByRole('region', { name: /validate a strategy/i });
  const agents = within(main).getByRole('region', { name: /research team never sleeps/i });
  const platform = within(main).getByRole('region', { name: /from on-chain trades/i });

  const order = [product, workflow, research, agents, platform];
  for (let index = 1; index < order.length; index += 1) {
    expect(
      order[index - 1].compareDocumentPosition(order[index]) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  }

  const targets: Record<string, HTMLElement> = {
    Product: product,
    'Copy trading': workflow,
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
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/pick a trader/i);

  fireEvent.click(algo);
  expect(algo).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/never seen/i);

  fireEvent.keyDown(algo, { key: 'ArrowRight' });
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/machinery underneath/i);

  fireEvent.keyDown(algo, { key: 'End' });
  expect(screen.getByRole('tabpanel')).toHaveTextContent(/guardrails/i);

  fireEvent.keyDown(algo, { key: 'Home' });
  expect(copy).toHaveAttribute('aria-selected', 'true');
});

it('describes the current architecture', () => {
  render(<App />);
  const platform = screen.getByRole('region', { name: /from on-chain trades/i });

  const layers = within(platform).getByRole('list', { name: 'System layers' });
  expect(
    within(layers)
      .getAllByRole('heading', { level: 3 })
      .map((heading) => heading.textContent),
  ).toEqual(['Sources', 'Server roles', 'API', 'Clients']);

  const dataLayer = within(platform).getByRole('group', { name: 'Data layer' });
  for (const store of ['Postgres', 'Redis', 'ClickHouse', 'Archive']) {
    expect(within(dataLayer).getByText(store)).toBeInTheDocument();
  }
  const fleet = within(platform).getByRole('group', { name: 'Node fleet' });
  expect(within(fleet).getByText(/go controls/i)).toBeVisible();

  const summary = within(platform).getByText('How nodes share the load');
  expect(summary.closest('details')).toBeInTheDocument();
});

it('keeps the research and agent safety statements', () => {
  render(<App />);
  const research = screen.getByRole('region', { name: /validate a strategy/i });
  const steps = within(research).getByRole('list', { name: 'Study steps' });
  expect(within(steps).getAllByRole('listitem')).toHaveLength(5);
  expect(within(research).getByText(/send no orders/i)).toBeVisible();

  const agents = screen.getByRole('region', { name: /research team never sleeps/i });
  expect(within(agents).getByText(/no tool at all/i)).toBeVisible();
  expect(within(agents).getByText('https://v0.api.luckyplans.xyz/mcp')).toBeInTheDocument();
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
