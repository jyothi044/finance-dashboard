import { Menu, Sun, Moon, Shield, Eye } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setRole } from '../../features/role/roleSlice';
import Badge from '../ui/Badge';

export default function Navbar({ onMenuClick, darkMode, onToggleDark, navbarBg }) {
  const dispatch = useDispatch();
  const role = useSelector(s => s.role.current);

  const textColor = darkMode ? 'text-white' : 'text-slate-900';
  const subTextColor = darkMode ? 'text-slate-500' : 'text-slate-600';
  const selectBg = darkMode ? 'rgba(15, 23, 42, 0.9)' : 'rgba(248, 250, 252, 0.9)';
  const selectBorder = darkMode ? 'border-white/10' : 'border-slate-200';
  const selectText = darkMode ? 'text-white' : 'text-slate-900';
  const buttonHover = darkMode ? 'hover:bg-white/5 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900';

  return (
    <header className={`sticky top-0 z-10 flex items-center justify-between px-4 sm:px-6 py-4 border-b transition-colors`} style={{ background: navbarBg, borderColor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}>
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className={`lg:hidden p-2 rounded-xl transition-colors ${buttonHover}`}
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden sm:block">
          <p className={`font-semibold text-sm ${textColor}`}>Good morning 👋</p>
          <p className={`text-xs ${subTextColor}`}>Here's your financial overview</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Dark mode toggle */}
        <button
          onClick={onToggleDark}
          className={`p-2 rounded-xl transition-colors ${buttonHover}`}
          title="Toggle theme"
        >
          {darkMode ? <Sun className="w-4.5 h-4.5" size={18} /> : <Moon className="w-4.5 h-4.5" size={18} />}
        </button>

        {/* Role switcher */}
        <div className={`flex items-center gap-2 rounded-xl px-3 py-2 border transition-colors ${selectBorder}`} style={{ background: selectBg }}>
          {role === 'admin' ? (
            <Shield className={`w-4 h-4 ${darkMode ? 'text-violet-400' : 'text-violet-600'}`} />
          ) : (
            <Eye className={`w-4 h-4 ${darkMode ? 'text-sky-400' : 'text-sky-600'}`} />
          )}
          <select
            value={role}
            onChange={e => dispatch(setRole(e.target.value))}
            className={`bg-transparent text-sm font-medium border-none outline-none cursor-pointer ${selectText}`}
          >
            <option value="admin" className={darkMode ? 'bg-slate-900' : 'bg-white'}>Admin</option>
            <option value="viewer" className={darkMode ? 'bg-slate-900' : 'bg-white'}>Viewer</option>
          </select>
        </div>

        <Badge variant={role}>{role === 'admin' ? 'Admin' : 'Viewer'}</Badge>
      </div>
    </header>
  );
}
