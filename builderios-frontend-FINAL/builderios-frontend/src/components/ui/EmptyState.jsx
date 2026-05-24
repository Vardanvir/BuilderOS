import Button from './Button';

const EmptyState = ({ icon = '○', title, description, action, actionLabel }) => (
  <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
    <div className="text-4xl text-[#252540] mb-4">{icon}</div>
    <h3 className="text-sm font-semibold text-slate-300 mb-2">{title}</h3>
    {description && <p className="text-xs text-slate-500 max-w-xs leading-relaxed mb-6">{description}</p>}
    {action && actionLabel && (
      <Button size="sm" onClick={action}>{actionLabel}</Button>
    )}
  </div>
);

export default EmptyState;
