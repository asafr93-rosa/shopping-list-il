export default function SkeletonCard() {
  return (
    <div
      className="rounded-2xl p-4 border"
      style={{ background: '#161B22', borderColor: '#30363D' }}
    >
      <div className="flex gap-3">
        {/* Image placeholder */}
        <div className="shimmer-bg rounded-xl shrink-0" style={{ width: 72, height: 72 }} />

        <div className="flex-1 flex flex-col gap-2.5">
          {/* Store + rank */}
          <div className="flex items-center gap-2">
            <div className="shimmer-bg rounded-lg" style={{ width: 40, height: 20 }} />
            <div className="shimmer-bg rounded-lg" style={{ width: 60, height: 20 }} />
          </div>
          {/* Name */}
          <div className="shimmer-bg rounded-lg" style={{ height: 16, width: '85%' }} />
          <div className="shimmer-bg rounded-lg" style={{ height: 16, width: '60%' }} />
          {/* Price */}
          <div className="shimmer-bg rounded-lg" style={{ height: 28, width: 100 }} />
        </div>
      </div>

      {/* Buttons row */}
      <div className="flex gap-2 mt-3">
        <div className="shimmer-bg rounded-xl flex-1" style={{ height: 40 }} />
        <div className="shimmer-bg rounded-xl" style={{ width: 80, height: 40 }} />
      </div>
    </div>
  )
}
