import { NavLink } from 'react-router-dom'
import { useShoppingStore } from '../../store/useShoppingStore'

export default function BottomNav() {
  const count = useShoppingStore((s) => s.savedItems.length)

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 flex border-t"
      style={{
        height: '64px',
        background: 'rgba(22, 27, 34, 0.95)',
        backdropFilter: 'blur(12px)',
        borderColor: '#30363D',
        zIndex: 50,
      }}
    >
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
            isActive ? 'text-[#00D4AA]' : 'text-[#8B949E]'
          }`
        }
        style={{ minHeight: '44px' }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        Search
      </NavLink>

      <NavLink
        to="/list"
        className={({ isActive }) =>
          `flex-1 flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors ${
            isActive ? 'text-[#00D4AA]' : 'text-[#8B949E]'
          }`
        }
        style={{ minHeight: '44px' }}
      >
        <div className="relative">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
          </svg>
          {count > 0 && (
            <span
              className="absolute -top-1.5 -right-2 text-[10px] font-bold rounded-full flex items-center justify-center"
              style={{
                background: '#00D4AA',
                color: '#0D1117',
                minWidth: '16px',
                height: '16px',
                padding: '0 3px',
              }}
            >
              {count > 99 ? '99+' : count}
            </span>
          )}
        </div>
        My List
      </NavLink>
    </nav>
  )
}
