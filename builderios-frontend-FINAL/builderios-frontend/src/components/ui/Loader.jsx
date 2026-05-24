// Spinner sizes
const sizeMap = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-10 h-10' };

export const Spinner = ({ size = 'md', className = '' }) => (
  <span
    className={`inline-block rounded-full border-2 border-current border-t-transparent animate-spin text-[#00cfff] ${sizeMap[size]} ${className}`}
  />
);

// Full-page loader
const Loader = ({ text = 'Loading…' }) => (
  <div className="fixed inset-0 bg-[#05050b] flex flex-col items-center justify-center gap-4 z-50">
    <div className="w-8 h-8 border-2 border-[#252540] border-t-[#00cfff] rounded-full animate-spin" />
    <p className="text-sm text-slate-500 font-mono">{text}</p>
  </div>
);

// Inline section loader
export const SectionLoader = ({ className = '' }) => (
  <div className={`flex items-center justify-center py-16 ${className}`}>
    <Spinner size="md" />
  </div>
);

export default Loader;
