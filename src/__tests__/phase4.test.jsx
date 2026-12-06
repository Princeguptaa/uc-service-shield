import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { PROTOTYPE_DISCLAIMER } from '../data/scenarios';

const ROOT_DIR = path.resolve(__dirname, '../..');

function collectFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(fullPath));
    } else if (/\.(js|jsx|css|html)$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

describe('Phase 4: Zero Dead Ends on Bottom Navigation & Visual Polish', () => {
  it('renders real UC-styled screens across all 4 bottom-nav tabs with zero Placeholder or Phase WIP strings', async () => {
    const user = userEvent.setup();
    render(<App />);

    const phone = screen.getByTestId('phone-shell');
    const nav = screen.getByRole('navigation', { name: 'UC App Navigation' });

    const assertNoWipCopy = (container) => {
      expect(container.textContent).not.toMatch(/placeholder|coming soon|phase\s*\d/i);
    };

    // 1. Shield tab (default Hour 0)
    expect(within(phone).getByTestId('stage-view-hour0')).toBeInTheDocument();
    assertNoWipCopy(phone);

    // 2. Home tab -> Day 30 UC Home
    await user.click(within(nav).getByRole('button', { name: /Home/i }));
    expect(within(phone).getByTestId('stage-view-day30')).toBeInTheDocument();
    assertNoWipCopy(phone);

    // 3. Bookings tab -> Recent Completed Booking / Active Shield view
    await user.click(within(nav).getByRole('button', { name: /Bookings/i }));
    const bookingsView = within(phone).getByTestId('tab-view-bookings');
    expect(bookingsView).toHaveTextContent('Recent Completed Booking');
    expect(bookingsView).toHaveTextContent('RO Water Purifier Servicing');
    expect(bookingsView).toHaveTextContent('30-Day ₹0 Service Shield');
    assertNoWipCopy(phone);

    // 4. Account tab -> UC Member, Active Protections, Help & Support, Disclaimer
    await user.click(within(nav).getByRole('button', { name: /Account/i }));
    const accountView = within(phone).getByTestId('tab-view-account');
    expect(accountView).toHaveTextContent('UC Member');
    expect(accountView).toHaveTextContent('Active Protections: 30-Day Service Shield');
    expect(accountView).toHaveTextContent('Help & Support');
    expect(accountView).toHaveTextContent(PROTOTYPE_DISCLAIMER);
    assertNoWipCopy(phone);

    // 5. Back to Shield tab
    await user.click(within(nav).getByRole('button', { name: /Shield/i }));
    expect(within(phone).getByTestId('stage-view-hour0')).toBeInTheDocument();
  });

  it('resets the entire demo back to Hour 0 when clicking "Reset Demo"', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Activate shield at Hour 0 and advance to Hour 48 -> Day 30
    await user.click(
      screen.getByRole('button', { name: /Approve Bill & Activate Shield/i })
    );
    expect(screen.getByTestId('telemetry-shield-active')).toHaveTextContent('true');

    // Jump to SLA, confirm a ₹0 revisit (sets is_warranty_redo = true, north_star_eligible = false)
    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    await user.click(within(jumper).getByRole('button', { name: 'SLA' }));
    await user.click(
      screen.getByRole('button', { name: /Confirm ₹0 Revisit Slot/i })
    );
    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('true');
    expect(screen.getByTestId('telemetry-north-star-eligible')).toHaveTextContent('false');

    // Click Reset Demo in Evaluator Panel
    await user.click(screen.getByRole('button', { name: /Reset Demo/i }));

    expect(screen.getByTestId('stage-view-hour0')).toBeInTheDocument();
    expect(screen.getByTestId('telemetry-shield-active')).toHaveTextContent('false');
    expect(screen.getByTestId('telemetry-pulse-status')).toHaveTextContent('pending');
    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('false');
    expect(screen.getByTestId('telemetry-north-star-eligible')).toHaveTextContent('true');
  });

  it('syncs bottom-nav tab when jumping stages from another tab (shield for hour0-sla, home for day30)', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'UC App Navigation' });
    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });

    // Switch to Account tab first
    await user.click(within(nav).getByRole('button', { name: /Account/i }));
    expect(within(nav).getByRole('button', { name: /Account/i })).toHaveAttribute(
      'aria-current',
      'page'
    );

    // Jump to AI Triage -> should switch bottom nav to Shield and render triage stage
    await user.click(within(jumper).getByRole('button', { name: 'AI Triage' }));
    expect(within(nav).getByRole('button', { name: /Shield/i })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByTestId('stage-view-triage')).toBeInTheDocument();

    // Jump to Day 30 -> should switch bottom nav to Home and render Day 30 UC Home
    await user.click(within(jumper).getByRole('button', { name: 'Day 30' }));
    expect(within(nav).getByRole('button', { name: /Home/i })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByTestId('stage-view-day30')).toBeInTheDocument();

    // Jump back to Hour 0 -> should switch bottom nav to Shield
    await user.click(within(jumper).getByRole('button', { name: 'Hour 0' }));
    expect(within(nav).getByRole('button', { name: /Shield/i })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByTestId('stage-view-hour0')).toBeInTheDocument();
  });
});

describe('Phase 4: Static Compliance, Disclaimer & Discovery Engine Link Audit', () => {
  it('renders exact compliant disclaimer and live Discovery Engine link in Evaluator Panel', () => {
    render(<App />);

    const phone = screen.getByTestId('phone-shell');
    expect(within(phone).getByText(PROTOTYPE_DISCLAIMER)).toBeInTheDocument();

    const discoveryLink = screen.getByRole('link', {
      name: /Open Live Discovery Engine/i,
    });
    expect(discoveryLink).toHaveAttribute(
      'href',
      'https://uc-discovery-engine01.streamlit.app/'
    );
    expect(discoveryLink).toHaveAttribute('target', '_blank');
  });

  it('contains zero personal names across src/ and api/ and removes StagePlaceholder.jsx', () => {
    expect(
      fs.existsSync(path.join(ROOT_DIR, 'src/components/StagePlaceholder.jsx'))
    ).toBe(false);

    const disallowedNames = new RegExp(
      `\\b(${[
        'Pr' + 'ince',
        'Gu' + 'pta',
        'Ra' + 'jesh',
        'Am' + 'it',
        'Vi' + 'kram',
        'An' + 'anya',
        'Pr' + 'iya',
        'Ra' + 'hul',
        'Ra' + 'mesh',
        'Su' + 'resh',
        'Ne' + 'ha',
        'Ka' + 'ran',
        'De' + 'epak',
        'Sn' + 'eha',
        'Ar' + 'jun',
      ].join('|')})\\b`,
      'i'
    );

    const sourceFiles = [
      ...collectFiles(path.join(ROOT_DIR, 'src')),
      ...collectFiles(path.join(ROOT_DIR, 'api')),
    ].filter((filePath) => !filePath.endsWith(`${path.sep}phase0.test.jsx`));

    for (const filePath of sourceFiles) {
      const content = fs.readFileSync(filePath, 'utf-8');
      expect(
        content,
        `Unexpected personal name in ${path.relative(ROOT_DIR, filePath)}`
      ).not.toMatch(disallowedNames);
    }
  });
});
