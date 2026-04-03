import SummaryCards from '../components/dashboard/SummaryCards';
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart from '../components/dashboard/SpendingBreakdownChart';
import { useSelector } from 'react-redux';
import { useTheme } from '../hooks/useTheme';
import { formatCurrencyFull } from '../utils/formatCurrency';

export default function Dashboard() {
  const { darkMode } = useTheme();
  const transactions = useSelector(s => s.transactions.items);
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Summary Cards Grid */}
      <SummaryCards />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BalanceTrendChart />
        </div>
        <div>
          <SpendingBreakdownChart />
        </div>
      </div>

      {/* Recent Transactions Section */}
      <div className={`rounded-2xl border overflow-hidden transition-all ${
        darkMode 
          ? 'bg-slate-900/50 border-slate-700/50 backdrop-blur-sm' 
          : 'bg-white border-slate-200'
      }`}>
        <div className={`px-8 py-6 border-b flex items-center justify-between ${
          darkMode 
            ? 'border-slate-700/50 bg-slate-800/30' 
            : 'border-slate-200 bg-slate-50'
        }`}>
          <div>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Recent Activity</h2>
            <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>Your latest {recent.length} transactions</p>
          </div>
          <a href="/transactions" className="text-blue-500 hover:text-blue-600 text-sm font-semibold">
            View all →
          </a>
        </div>

        <div className="divide-y" style={{ borderColor: darkMode ? 'rgba(71, 85, 105, 0.2)' : 'rgba(226, 232, 240, 0.5)' }}>
          {recent.map((t) => (
            <div
              key={t.id}
              className={`px-8 py-4 flex items-center justify-between transition-colors ${
                darkMode ? 'hover:bg-slate-800/30' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-semibold ${
                  t.type === 'income' 
                    ? (darkMode ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600') 
                    : (darkMode ? 'bg-red-500/20 text-red-400' : 'bg-red-100 text-red-600')
                }`}>
                  {t.type === 'income' ? '+' : '−'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm truncate ${darkMode ? 'text-white' : 'text-slate-900'}`}>{t.description}</p>
                  <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>{t.category} • {t.date}</p>
                </div>
              </div>
              <span className={`text-sm font-bold flex-shrink-0 ml-4 ${t.type === 'income' ? 'text-emerald-500' : 'text-red-500'}`}>
                {t.type === 'income' ? '+' : '−'}{formatCurrencyFull(t.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
