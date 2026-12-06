import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Phase 3: Stage 4A — ₹0 Revisit Slot Picker & Automatic Escalation SLA', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('books a ₹0 revisit slot, shows tracking card, and locks telemetry to is_warranty_redo = true & north_star_eligible = false', async () => {
    const user = userEvent.setup();
    render(<App />);

    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'SLA' }));

    const slaView = screen.getByTestId('stage-view-sla');
    const picker = within(slaView).getByTestId('revisit-slot-picker');

    expect(picker).toHaveTextContent('₹0 Diagnostic Revisit');
    expect(picker).toHaveTextContent('Today, 4:00 PM');
    expect(picker).toHaveTextContent('Tomorrow, 10:00 AM');
    expect(picker).toHaveTextContent('Tomorrow, 2:00 PM');
    expect(picker).toHaveTextContent(
      'Total Payable: ₹0 (Covered by 30-Day Service Shield)'
    );

    await user.click(within(picker).getByRole('button', { name: /Tomorrow, 10:00 AM/i }));
    await user.click(within(picker).getByRole('button', { name: /Confirm ₹0 Revisit Slot/i }));

    const confirmedCard = within(slaView).getByTestId('revisit-confirmed-card');
    expect(confirmedCard).toHaveTextContent('Revisit Confirmed');
    expect(confirmedCard).toHaveTextContent('Verified UC Pro Assigned');
    expect(confirmedCard).toHaveTextContent('Tomorrow, 10:00 AM');
    expect(confirmedCard).toHaveTextContent('Excluded from 90-Day Non-Redo Repeat');

    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('true');
    expect(screen.getByTestId('telemetry-north-star-eligible')).toHaveTextContent('false');
  });

  it('handles HUMAN_BORDERLINE specialist callback summary and allows simulating specialist-approved ₹0 revisit', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Offline')));

    render(<App />);

    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'AI Triage' }));

    const triageView = screen.getByTestId('stage-view-triage');
    const quickRegion = within(triageView).getByRole('region', {
      name: 'Quick Symptom Selector',
    });
    const chips = within(quickRegion).getAllByRole('button');
    await user.click(chips[1]); // Billing Dispute -> HUMAN_BORDERLINE

    const outcome = await within(triageView).findByTestId('triage-outcome-card');
    await user.click(
      within(outcome).getByRole('button', {
        name: /Continue to Resolution \/ Escalation View/i,
      })
    );

    const slaView = screen.getByTestId('stage-view-sla');
    const callbackCard = within(slaView).getByTestId('specialist-callback-card');
    expect(callbackCard).toHaveTextContent('Priority Specialist Callback');
    expect(callbackCard).toHaveTextContent('UC-AP-84920');

    await user.click(
      within(callbackCard).getByRole('button', {
        name: /Simulate Specialist-Approved ₹0 Revisit/i,
      })
    );

    expect(within(slaView).getByTestId('revisit-slot-picker')).toBeInTheDocument();
  });

  it('triggers Escalation SLA on "Simulate Revisit Failed", exposes Senior Specialist & Instant Refund, and confirms resolution', async () => {
    const user = userEvent.setup();
    render(<App />);

    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'SLA' }));

    const slaView = screen.getByTestId('stage-view-sla');
    await user.click(
      within(slaView).getByRole('button', { name: /Confirm ₹0 Revisit Slot/i })
    );

    // Tap Simulate Revisit Failed
    await user.click(
      within(slaView).getByRole('button', { name: /Simulate Revisit Failed/i })
    );

    const escalationCard = within(slaView).getByTestId('escalation-sla-card');
    expect(escalationCard).toHaveTextContent('UC Escalation SLA Triggered');
    expect(escalationCard).toHaveTextContent(
      "Your revisit didn't fully resolve the issue. Choose your instant guarantee resolution:"
    );

    const seniorBtn = within(escalationCard).getByRole('button', {
      name: /Dispatch Senior UC Specialist \(₹0, Priority Slot\)/i,
    });
    const refundBtn = within(escalationCard).getByRole('button', {
      name: /Instant Full Refund \(₹599 to Original Mode\)/i,
    });
    expect(seniorBtn).toBeInTheDocument();
    expect(refundBtn).toBeInTheDocument();

    // Confirm Instant Full Refund
    await user.click(refundBtn);

    const resolvedCard = within(slaView).getByTestId('sla-resolved-card');
    expect(resolvedCard).toHaveTextContent('SLA Resolved · Trust Preserved');
    expect(resolvedCard).toHaveTextContent('Full Refund (₹599)');
    expect(screen.getByTestId('telemetry-north-star-eligible')).toHaveTextContent('false');

    // Fast-forward to Day 30 UC Home
    await user.click(
      within(resolvedCard).getByRole('button', {
        name: /Fast-Forward to Day 30 \(UC Home\)/i,
      })
    );
    expect(screen.getByTestId('stage-view-day30')).toBeInTheDocument();
  });
});

describe('Phase 3: Stage 4B — Day 30 Non-Discounted Cross-Category Trust Handoff', () => {
  it('renders non-discounted UC Home options (zero coupons/discounts) and flips telemetry to north_star_eligible = true on booking', async () => {
    const user = userEvent.setup();
    render(<App />);

    // First book a ₹0 revisit so telemetry starts as is_warranty_redo = true, north_star_eligible = false
    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'SLA' }));
    await user.click(
      screen.getByRole('button', { name: /Confirm ₹0 Revisit Slot/i })
    );

    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('true');
    expect(screen.getByTestId('telemetry-north-star-eligible')).toHaveTextContent('false');

    // Happy-path fast-forward to Day 30
    await user.click(
      screen.getByRole('button', { name: /Mark Resolved -> Fast-Forward to Day 30/i })
    );

    const day30View = screen.getByTestId('stage-view-day30');
    expect(day30View).toHaveTextContent(
      'Your RO has been running smoothly for 30 days · Keep your home effortless'
    );
    expect(day30View).toHaveTextContent('Bathroom Deep Cleaning');
    expect(day30View).toHaveTextContent('₹499');
    expect(day30View).toHaveTextContent('Salon Classic at Home');
    expect(day30View).toHaveTextContent('₹799');

    // Strictly zero promotional discounts or coupon copy
    expect(day30View.textContent).not.toMatch(/\b(coupon|discount|promo|cashback|off)\b/i);

    // Book Bathroom Deep Cleaning
    const cleaningCard = within(day30View).getByTestId(
      'planned-service-bathroom-deep-cleaning'
    );
    await user.click(within(cleaningCard).getByRole('button', { name: /Book Service/i }));

    const bookingConfirmed = within(day30View).getByTestId('day30-booking-confirmed');
    expect(bookingConfirmed).toHaveTextContent('New Paid Booking Confirmed');
    expect(bookingConfirmed).toHaveTextContent('Bathroom Deep Cleaning · ₹499');
    expect(bookingConfirmed).toHaveTextContent('Counts toward 90-Day Non-Redo Repeat Rate');

    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('false');
    expect(screen.getByTestId('telemetry-north-star-eligible')).toHaveTextContent('true');

    // Also verify Split AC scenario dynamically renders AC copy on Day 30
    await user.click(screen.getByRole('button', { name: /Split AC Servicing/i }));
    await user.click(within(jumper).getByRole('button', { name: 'Day 30' }));
    expect(screen.getByTestId('stage-view-day30')).toHaveTextContent(
      'Your AC has been running smoothly for 30 days · Keep your home effortless'
    );
  });
});
