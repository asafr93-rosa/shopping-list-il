import { useNavigate } from 'react-router-dom'

export default function EmptyList() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 px-6">
      <div
        className="rounded-2xl flex items-center justify-center mb-2"
        style={{ width: 80, height: 80, background: '#161B22', border: '1px solid #30363D' }}
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#484F58" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
        </svg>
      </div>

      <div className="text-center">
        <p className="font-semibold mb-1.5" style={{ color: '#E6EDF3', fontSize: '17px' }}>
          Your list is empty
        </p>
        <p className="text-sm leading-relaxed" style={{ color: '#8B949E' }}>
          Search for products and save the best deals to track them here.
        </p>
      </div>

      <button
        onClick={() => navigate('/')}
        className="rounded-xl font-semibold text-sm flex items-center gap-2 transition-colors"
        style={{ background: '#00D4AA', color: '#0D1117', padding: '12px 24px', minHeight: '44px' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        Start Searching
      </button>
    </div>
  )
}
