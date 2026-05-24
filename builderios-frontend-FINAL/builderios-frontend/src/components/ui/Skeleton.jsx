// Animated skeleton blocks for loading states
const Skeleton = ({ className = '', style = {} }) => (
  <div
    className={`rounded animate-pulse ${className}`}
    style={{ background: 'linear-gradient(90deg, #141424 25%, #1a1a2e 50%, #141424 75%)', backgroundSize: '200% 100%', ...style }}
  />
);

export const SkeletonCard = ({ rows = 3, height = 16 }) => (
  <div className="card flex flex-col gap-3">
    <Skeleton className="h-4 w-2/5" />
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton key={i} style={{ height, width: `${100 - i * 12}%` }} />
    ))}
  </div>
);

export const SkeletonStatRow = ({ count = 4 }) => (
  <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="card flex flex-col gap-2 items-center py-4">
        <Skeleton className="h-8 w-16" />
        <Skeleton className="h-3 w-20" />
      </div>
    ))}
  </div>
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="card p-0 overflow-hidden">
    <div className="p-3 border-b border-[#1e1e30]" style={{ background: '#0a0a12' }}>
      <Skeleton className="h-4 w-32" />
    </div>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex gap-4 px-4 py-3 border-b border-[#1e1e30] last:border-0">
        <Skeleton className="h-4 w-4 rounded-sm flex-shrink-0" />
        <Skeleton style={{ height: 14, width: `${50 + Math.random() * 30}%` }} />
        <Skeleton className="h-4 w-16 ml-auto" />
      </div>
    ))}
  </div>
);

export const SkeletonHabitGrid = ({ count = 4 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="card flex flex-col gap-4">
        <div className="flex gap-3">
          <Skeleton className="w-9 h-9 rounded-lg flex-shrink-0" />
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </div>
        <div className="flex gap-1.5">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-12 rounded-full" />
        </div>
        <Skeleton className="h-1.5 w-full rounded-full" />
        <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(28,1fr)' }}>
          {Array.from({ length: 28 }).map((_, j) => (
            <Skeleton key={j} className="rounded-sm" style={{ aspectRatio: '1' }} />
          ))}
        </div>
        <Skeleton className="h-9 w-full rounded-lg" />
      </div>
    ))}
  </div>
);

export default Skeleton;
