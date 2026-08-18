import { useState } from 'react'
import { Menu, Search, Bell, ChevronDown } from 'lucide-react'

const notifications = [
  {
    id: 1,
    text: 'Shipment IMP-20481 has arrived at Colombo Port.',
    time: '12 min ago',
    unread: true,
  },
  {
    id: 2,
    text: 'Your customs documentation requires attention.',
    time: '1 hr ago',
    unread: true,
  },
  { id: 3, text: 'Agent ABC submitted a new bid.', time: '3 hrs ago', unread: false },
]

export default function Topbar({ onOpenMobileNav }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border bg-white px-4 sm:px-6">
      <button
        onClick={onOpenMobileNav}
        className="rounded-md p-1.5 text-ink-secondary hover:bg-slate-100 md:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative w-full max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary" />
        <input
          type="text"
          placeholder="Search products, HS codes, shipments…"
          className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-secondary focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              setNotifOpen((v) => !v)
              setProfileOpen(false)
            }}
            className="relative rounded-md p-2 text-ink-secondary hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 z-30 mt-2 w-80 rounded-card border border-border bg-white shadow-subtle">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="text-sm font-semibold text-ink">Notifications</span>
                <span className="text-xs text-ink-secondary">{unreadCount} new</span>
              </div>
              <ul className="max-h-72 overflow-y-auto">
                {notifications.map((n) => (
                  <li
                    key={n.id}
                    className="flex items-start gap-2.5 border-b border-border px-4 py-3 last:border-b-0 hover:bg-surface"
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        n.unread ? 'bg-primary' : 'bg-transparent'
                      }`}
                    />
                    <div>
                      <p className="text-sm leading-snug text-ink">{n.text}</p>
                      <p className="mt-0.5 text-xs text-ink-secondary">{n.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <button className="w-full border-t border-border px-4 py-2.5 text-center text-sm font-medium text-primary hover:bg-primary-light">
                View all notifications
              </button>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-border" />

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen((v) => !v)
              setNotifOpen(false)
            }}
            className="flex items-center gap-2 rounded-md py-1.5 pl-1.5 pr-2 hover:bg-slate-100"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-light text-xs font-semibold text-primary">
              NT
            </div>
            <span className="hidden text-sm font-medium text-ink sm:inline">Nova Traders</span>
            <ChevronDown className="hidden h-3.5 w-3.5 text-ink-secondary sm:inline" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 z-30 mt-2 w-52 rounded-card border border-border bg-white py-1 shadow-subtle">
              <button className="block w-full px-4 py-2 text-left text-sm text-ink hover:bg-surface">
                Company profile
              </button>
              <button className="block w-full px-4 py-2 text-left text-sm text-ink hover:bg-surface">
                Settings
              </button>
              <div className="my-1 border-t border-border" />
              <button className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
