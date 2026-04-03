import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, X, TrendingUp } from 'lucide-react';

const navItems = [
  { to: '/',             icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: ArrowLeftRight,  label: 'Transactions' },
  { to: '/insights',     icon: Lightbulb,       label: 'Insights' },
];

export default function Sidebar({ open, onClose, darkMode, sidebarBg }) {
  const textColor = darkMode ? 'text-white' : 'text-slate-900';
  const subTextColor = darkMode ? 'text-slate-500' : 'text-slate-600';
  const borderColor = darkMode ? 'border-white/5' : 'border-slate-200';
  const navItemActive = darkMode
    ? 'bg-violet-600/20 text-violet-400 border border-violet-500/20'
    : 'bg-violet-100 text-violet-700 border border-violet-300';
  const navItemInactive = darkMode
    ? 'text-slate-400 hover:text-white hover:bg-white/5'
    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100';

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div className={`fixed inset-0 z-20 lg:hidden ${darkMode ? 'bg-black/50' : 'bg-black/20'}`} onClick={onClose} />
      )}

      <aside
        className={`
        fixed top-0 left-0 h-full z-30 w-64 flex flex-col
        border-r transition-all duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
        ${borderColor}
      `}
        style={{ background: sidebarBg }}
      >
        {/* Logo */}
        <div className={`flex items-center justify-between px-6 py-5 border-b ${borderColor}`}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className={`font-bold text-sm leading-none ${textColor}`}>FinanceOS</p>
              <p className={`text-xs mt-0.5 ${subTextColor}`}>Dashboard</p>
            </div>
          </div>
          <button onClick={onClose} className={`lg:hidden p-1.5 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-200 text-slate-600'}`}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <p className={`text-xs font-semibold uppercase tracking-wider px-3 mb-3 ${darkMode ? 'text-slate-600' : 'text-slate-500'}`}>Menu</p>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? navItemActive
                    : navItemInactive
                }`
              }
            >
              <Icon className="w-4.5 h-4.5 flex-shrink-0" size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className={`px-4 py-4 border-t ${borderColor}`}>
          <p className={`text-xs text-center ${darkMode ? 'text-slate-600' : 'text-slate-500'}`}>Finance Dashboard v1.0</p>
        </div>
      </aside>
    </>
  );
}
