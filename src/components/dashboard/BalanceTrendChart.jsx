import { useSelector } from 'react-redux';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useTheme } from '../../hooks/useTheme';
import { getMonthlyData } from '../../utils/groupByCategory';
import { formatCurrency } from '../../utils/formatCurrency';
import EmptyState from '../ui/EmptyState';

const CustomTooltip = ({ active, payload, label, darkMode }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={`rounded-2xl p-4 shadow-lg border-2 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
      <p className={`text-sm font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 text-sm">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
          <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>{p.name === 'income' ? 'Income' : 'Expenses'}:</span>
          <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrendChart() {
  const { darkMode } = useTheme();
  const transactions = useSelector(s => s.transactions.items);
  const data = getMonthlyData(transactions);

  if (!data.length) return <EmptyState title="No trend data" />;

  const gridColor = darkMode ? 'rgba(71, 85, 105, 0.2)' : 'rgba(226, 232, 240, 0.5)';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div className={`rounded-3xl p-8 border-2 ${darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white border-slate-200'}`}>
      <div className="mb-8">
        <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Balance Trend</h3>
        <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>Income vs Expenses over time</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="label" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
          <Area type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} fill="url(#incomeGrad)" dot={{ fill: '#10b981', r: 5 }} />
          <Area type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} fill="url(#expenseGrad)" dot={{ fill: '#ef4444', r: 5 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
