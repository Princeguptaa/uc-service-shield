import { Home, CalendarCheck2, ShieldCheck, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'bookings', label: 'Bookings', Icon: CalendarCheck2 },
  { id: 'shield', label: 'Shield', Icon: ShieldCheck, badge: '30d' },
  { id: 'account', label: 'Account', Icon: User },
];

export default function BottomNav({ activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="UC App Navigation"
      className="border-t border-uc-border bg-uc-canvas px-2 py-1.5 shrink-0"
    >
      <ul className="grid grid-cols-4 gap-1">
        {NAV_ITEMS.map(({ id, label, Icon, badge }) => {
          const isActive = activeTab === id;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative w-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-uc-ink bg-uc-soft font-semibold'
                    : 'text-uc-muted hover:text-uc-ink'
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`w-5 h-5 ${
                      isActive
                        ? id === 'shield'
                          ? 'text-uc-shield'
                          : 'text-uc-purple'
                        : 'text-uc-muted'
                    }`}
                    strokeWidth={isActive ? 2.2 : 1.8}
                  />
                  {badge && (
                    <span className="absolute -top-1 -right-3.5 rounded-full bg-uc-shield-soft text-uc-shield border border-uc-shield/25 px-1 text-[9px] font-semibold leading-tight">
                      {badge}
                    </span>
                  )}
                </div>
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
