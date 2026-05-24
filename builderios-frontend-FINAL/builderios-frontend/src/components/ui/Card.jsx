const Card = ({ children, className = '', hover = false, ...props }) => (
  <div
    className={`
      bg-[#0f0f1a] border border-[#1e1e30] rounded-xl p-5
      ${hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-[#252540] hover:shadow-lg' : ''}
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

export const CardHeader = ({ title, subtitle, action }) => (
  <div className="flex items-center justify-between mb-4">
    <div>
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

export default Card;
