const Input = ({
  label,
  error,
  hint,
  className = '',
  containerClassName = '',
  ...props
}) => (
  <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
    {label && (
      <label className="text-xs font-medium text-slate-400 uppercase tracking-wide">
        {label}
      </label>
    )}
    <input
      className={`
        bg-[#0f0f1a] border rounded px-3 py-2.5 text-sm text-slate-100
        placeholder-slate-600 outline-none transition-colors w-full
        ${error
          ? 'border-red-500/60 focus:border-red-500 focus:ring-1 focus:ring-red-500/20'
          : 'border-[#252540] focus:border-[#00cfff] focus:ring-1 focus:ring-[#00cfff]/20'
        }
        ${className}
      `}
      {...props}
    />
    {error && <p className="text-xs text-red-400">{error}</p>}
    {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
  </div>
);

export default Input;
