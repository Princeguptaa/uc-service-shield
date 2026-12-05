import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { PROTOTYPE_DISCLAIMER, SCENARIOS, STAGES } from '../data/scenarios';

const ROOT_DIR = path.resolve(__dirname, '../..');

function collectTextFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectTextFiles(fullPath));
    } else if (/\.(js|jsx|html|md|css|json)$/i.test(entry.name) && !entry.name.endsWith('lock.json')) {
      files.push(fullPath);
    }
  }
  return files;
}

describe('Phase 0: Scenario Data Integrity', () => {
  it('defines the two required appliance/AC scenarios with ₹0 unapproved extras and 30-day shield rules', () => {
    expect(SCENARIOS).toHaveLength(2);

    const ro = SCENARIOS.find((s) => s.id === 'ro-servicing');
    const ac = SCENARIOS.find((s) => s.id === 'ac-servicing');

    expect(ro).toBeDefined();
    expect(ro.title).toBe('RO Water Purifier Servicing');
    expect(ro.price).toBe(599);
    expect(ro.priceFormatted).toBe('₹599');

    expect(ac).toBeDefined();
    expect(ac.title).toBe('Split AC Servicing');
    expect(ac.price).toBe(649);
    expect(ac.priceFormatted).toBe('₹649');

    for (const scenario of SCENARIOS) {
      expect(scenario.lockedScope.length).toBeGreaterThanOrEqual(3);
      expect(scenario.unapprovedExtras).toBe(0);
      expect(scenario.itemizedBill.some((item) => item.amount === 0 && item.type === 'extra')).toBe(true);
      expect(scenario.shieldCoverage.durationDays).toBe(30);
      expect(scenario.shieldCoverage.revisitFee).toBe(0);
      expect(scenario.shieldCoverage.covered.length).toBeGreaterThanOrEqual(3);
      expect(scenario.symptomChips.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('Phase 0: Compliance & Privacy Guardrails', () => {
  it('contains exact compliant disclaimer text in prototype and problemstatement.md', () => {
    expect(PROTOTYPE_DISCLAIMER).toBe(
      'Interactive Concept Prototype · Research tool. Not affiliated with Urban Company.'
    );
    const problemStatement = fs.readFileSync(path.join(ROOT_DIR, 'problemstatement.md'), 'utf-8');
    expect(problemStatement).toContain('Research tool. Not affiliated with Urban Company.');
  });

  it('contains zero personal names across app source files and documentation', () => {
    const disallowedNamePattern =
      /\b(Prince|Gupta|Rajesh|Amit|Vikram|Ananya|Priya|Rahul|Ramesh|Suresh|Neha|Karan|Deepak|Sneha|Arjun)\b/i;

    const files = collectTextFiles(ROOT_DIR).filter(
      (filePath) => !filePath.endsWith(`${path.sep}phase0.test.jsx`)
    );

    for (const filePath of files) {
      const content = fs.readFileSync(filePath, 'utf-8');
      expect(content, `Unexpected personal name in ${path.relative(ROOT_DIR, filePath)}`).not.toMatch(
        disallowedNamePattern
      );
    }
  });
});

describe('Phase 0: Responsive App Shell, Bottom Nav & Stage Jumper', () => {
  it('renders phone shell, bottom nav, exact disclaimer footer, and live telemetry', () => {
    render(<App />);

    expect(screen.getByTestId('phone-shell')).toBeInTheDocument();
    expect(screen.getAllByText(PROTOTYPE_DISCLAIMER).length).toBeGreaterThanOrEqual(1);

    // Bottom navigation tabs
    const nav = screen.getByRole('navigation', { name: 'UC App Navigation' });
    expect(nav).toHaveTextContent('Home');
    expect(nav).toHaveTextContent('Bookings');
    expect(nav).toHaveTextContent('Shield');
    expect(nav).toHaveTextContent('Account');

    // Telemetry box shows baseline is_warranty_redo = false
    expect(screen.getByTestId('telemetry-warranty-redo')).toHaveTextContent('false');
  });

  it('switches scenarios from the PM Evaluator Controls', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('stage-view-hour0')).toHaveTextContent('RO Water Purifier Servicing');
    expect(screen.getByTestId('stage-view-hour0')).toHaveTextContent('₹599');

    await user.click(screen.getByRole('button', { name: /Split AC Servicing/i }));

    expect(screen.getByTestId('stage-view-hour0')).toHaveTextContent('Split AC Servicing');
    expect(screen.getByTestId('stage-view-hour0')).toHaveTextContent('₹649');
  });

  it('jumps across all 5 loop stages using the Stage Jumper', async () => {
    const user = userEvent.setup();
    render(<App />);

    const jumper = screen.getByRole('region', { name: 'Stage Jumper' });
    expect(jumper).toBeInTheDocument();

    for (const stage of STAGES) {
      const btn = jumper.querySelector(`button:nth-of-type(${STAGES.indexOf(stage) + 1})`);
      expect(btn).toBeTruthy();
      await user.click(btn);
      expect(screen.getByTestId(`stage-view-${stage.id}`)).toHaveTextContent(stage.title);
    }
  });

  it('navigates bottom nav tabs and opens mobile evaluator drawer', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Bookings/i }));
    expect(screen.getByText('Recent Completed Booking')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open PM Evaluator Controls' }));
    expect(
      screen.getByRole('dialog', { name: 'PM Evaluator Controls Drawer' })
    ).toBeInTheDocument();
  });
});
