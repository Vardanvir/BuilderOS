const variantMap = {
  primary:   'bg-[#00cfff] hover:bg-[#00a8d4] text-black font-semibold',
  secondary: 'bg-[#141424] hover:bg-[#1a1a2e] text-slate-100 border border-[#252540]',
  ghost:     'bg-transparent hover:bg-[#141424] text-slate-400 hover:text-slate-100',
  danger:    'bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/30',
  success:   'bg-green-500/15 hover:bg-green-500/25 text-green-400 border border-green-500/30',
};

const sizeMap = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  onClick,
  ...props
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled || loading}
    className={`
      inline-flex items-center justify-center gap-2 rounded font-medium
      transition-all duration-150 cursor-pointer select-none
      disabled:opacity-50 disabled:cursor-not-allowed
      ${variantMap[variant] || variantMap.primary}
      ${sizeMap[size] || sizeMap.md}
      ${className}
    `}
    {...props}
  >
    {loading && (
      <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
    )}
    {children}
  </button>
);

export default Button;
