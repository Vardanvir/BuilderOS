const colorMap = {
  cyan:   'bg-[#00cfff]/10 text-[#00cfff]',
  green:  'bg-green-500/10 text-green-400',
  amber:  'bg-amber-500/10 text-amber-400',
  red:    'bg-red-500/10 text-red-400',
  purple: 'bg-purple-500/10 text-purple-400',
  gray:   'bg-slate-500/10 text-slate-400',
};

const Badge = ({ children, color = 'gray', className = '' }) => (
  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold tracking-wide ${colorMap[color] || colorMap.gray} ${className}`}>
    {children}
  </span>
);

export default Badge;
