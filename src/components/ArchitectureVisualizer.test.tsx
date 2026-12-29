import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ArchitectureVisualizer from './ArchitectureVisualizer';

describe('ArchitectureVisualizer', () => {
  it('renders the monolith and its active request path', () => {
    render(<ArchitectureVisualizer locale="en" />);
    expect(screen.getByRole('button', { name: 'Monolith' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('heading', { name: 'Monolithic application' })).toBeTruthy();
    expect(screen.getByText((_content, element) => element?.tagName === 'SPAN' && element.textContent === 'Monolithic application → Database')).toBeTruthy();
  });

  it('switches scenario and updates backend context and trade-offs', async () => {
    const user = userEvent.setup(); render(<ArchitectureVisualizer locale="en" />);
    await user.click(screen.getByRole('button', { name: 'Microservices' }));
    expect(screen.getByRole('heading', { name: 'Backend services' })).toBeTruthy();
    expect(screen.getByText(/Distributed boundaries add contracts/)).toBeTruthy();
    expect(screen.getByText(/Requires mature deployment/)).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Play request flow' })).toBeTruthy();
  });

  it('lets keyboard users select components and reads localized context', async () => {
    const user = userEvent.setup(); render(<ArchitectureVisualizer locale="pt" />);
    const gateway = screen.getAllByRole('button', { name: 'API gateway. Ativo' })[0];
    gateway.focus(); await user.keyboard('{Enter}');
    const details = screen.getByRole('region', { name: 'API gateway' });
    expect(within(details).getByText('Responsabilidades')).toBeTruthy();
    expect(gateway.getAttribute('aria-pressed')).toBe('true');
  });

  it('plays, pauses and resets the request demonstration', async () => {
    const user = userEvent.setup();
    render(<ArchitectureVisualizer locale="en" />);
    await user.click(screen.getByRole('button', { name: 'Play request flow' }));
    expect(screen.getByRole('button', { name: 'Pause request flow' })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toContain('Step 1');
    await user.click(screen.getByRole('button', { name: 'Pause request flow' }));
    expect(screen.getByRole('button', { name: 'Play request flow' })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Reset request flow' }));
    expect(screen.getByRole('status').textContent).not.toContain('Step');
  });
});
