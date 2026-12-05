import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Phase 1: Stage 1 — Hour 0 Closeout Guarantee Card', () => {
  it('renders RO (₹599) and Split AC (₹649) closeout cards with Verified UC Pro, ₹0 unapproved extras, and 30-Day Service Shield', async () => {
    const user = userEvent.setup();
    render(<App />);

    const roView = screen.getByTestId('stage-view-hour0');
    expect(roView).toHaveTextContent('RO Water Purifier Servicing');
    expect(roView).toHaveTextContent('₹599');
    expect(roView).toHaveTextContent('Verified UC Pro');
    expect(roView).toHaveTextContent('Job Completed Today');
    expect(roView).toHaveTextContent('Unapproved Extra Charges: ₹0');
    expect(roView).toHaveTextContent('30-Day Service Shield');
    expect(roView).toHaveTextContent('₹0 Diagnostic & Workmanship Revisit');
    expect(roView).toHaveTextContent('Complete sediment & pre-filter housing cleaning');

    // Switch to Split AC Servicing ₹649
    await user.click(screen.getByRole('button', { name: /Split AC Servicing/i }));
    const acView = screen.getByTestId('stage-view-hour0');
    expect(acView).toHaveTextContent('Split AC Servicing');
    expect(acView).toHaveTextContent('₹649');
    expect(acView).toHaveTextContent('Unapproved Extra Charges: ₹0');
    expect(acView).toHaveTextContent('Foam-jet deep cleaning of indoor cooling coils & blower');
  });

  it('activates shield on CTA click, updates telemetry, and fast-forwards to Hour 48', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('telemetry-shield-active')).toHaveTextContent('false');
    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('false');

    await user.click(screen.getByRole('button', { name: /Approve Bill & Activate Shield/i }));

    expect(screen.getByTestId('telemetry-shield-active')).toHaveTextContent('true');
    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('false');
    expect(screen.getByTestId('shield-activated-banner')).toHaveTextContent(
      'Bill Locked & 30-Day Service Shield Active!'
    );

    await user.click(screen.getByRole('button', { name: /Fast-Forward to Hour 48 Check-In/i }));

    expect(screen.getByTestId('stage-view-hour48')).toBeInTheDocument();
    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    expect(within(jumper).getByRole('button', { name: 'Hour 48' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });
});

describe('Phase 1: Stage 2 — Hour 48 Proactive Pulse Check', () => {
  it('renders Push and WhatsApp check-in banners and 28 days remaining on 30-Day Service Shield', async () => {
    const user = userEvent.setup();
    render(<App />);

    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'Hour 48' }));

    const hour48 = screen.getByTestId('stage-view-hour48');
    expect(screen.getByTestId('pulse-checkin-banner')).toHaveTextContent(
      'UC Service Shield · 48h Check-In: Is your RO Water Purifier Servicing working smoothly?'
    );
    expect(screen.getByTestId('pulse-checkin-banner')).toHaveTextContent('Urban Company · Push');
    expect(hour48).toHaveTextContent('28 days remaining');

    await user.click(screen.getByRole('button', { name: 'WhatsApp' }));
    expect(screen.getByTestId('pulse-checkin-banner')).toHaveTextContent(
      'WhatsApp · Verified Business'
    );
  });

  it('logs pulse_status = "healthy", shows confirmation, and transitions to Day 30 on "Working great"', async () => {
    const user = userEvent.setup();
    render(<App />);

    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'Hour 48' }));

    await user.click(screen.getByRole('button', { name: /Working great/i }));

    expect(screen.getByTestId('telemetry-pulse-status')).toHaveTextContent('healthy');
    expect(screen.getByTestId('stage-view-day30')).toBeInTheDocument();
    expect(screen.getByTestId('pulse-healthy-confirmation')).toHaveTextContent(
      '48h Pulse Logged: Working Great'
    );
    expect(within(jumper).getByRole('button', { name: 'Day 30' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('logs pulse_status = "issue_flagged" and transitions to AI Triage on "Still having an issue"', async () => {
    const user = userEvent.setup();
    render(<App />);

    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'Hour 48' }));

    await user.click(screen.getByRole('button', { name: /Still having an issue/i }));

    expect(screen.getByTestId('telemetry-pulse-status')).toHaveTextContent('issue_flagged');
    expect(screen.getByTestId('stage-view-triage')).toBeInTheDocument();
    expect(within(jumper).getByRole('button', { name: 'AI Triage' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });
});
