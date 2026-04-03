const variants = {
  income: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20',
  expense: 'bg-red-500/15 text-red-400 border border-red-500/20',
  admin: 'bg-violet-500/15 text-violet-400 border border-violet-500/20',
  viewer: 'bg-sky-500/15 text-sky-400 border border-sky-500/20',
  default: 'bg-slate-500/15 text-slate-400 border border-slate-500/20',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant] || variants.default} ${className}`}>
      {children}
    </span>
  );
}
