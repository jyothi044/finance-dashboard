import { useSelector } from 'react-redux';
import { useTheme } from '../../hooks/useTheme';
import { TrendingUp, TrendingDown, Award, Zap, BarChart3, Target } from 'lucide-react';
import { groupByCategory, getMonthlyData } from '../../utils/groupByCategory';
import { formatCurrency } from '../../utils/formatCurrency';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label, darkMode }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={`rounded-2xl p-3 shadow-lg border-2 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
      <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{label}</p>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className={darkMode ? 'text-slate-400' : 'text-slate-600'}>{p.name === 'income' ? 'Income' : 'Expenses'}:</span>
          <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function InsightsSection() {
  const { darkMode } = useTheme();
  const transactions = useSelector(s => s.transactions.items);

  const byCategory = groupByCategory(transactions);
  const monthly = getMonthlyData(transactions);

  const topCategory = byCategory[0];
  const biggestExpense = transactions.filter(t => t.type === 'expense').sort((a, b) => b.amount - a.amount)[0];

  const lastTwo = monthly.slice(-2);
  const prevMonth = lastTwo[0];
  const currMonth = lastTwo[1];
  const expenseDiff = currMonth && prevMonth
    ? Math.round(((currMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100)
    : null;

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  const insightCards = [
    {
      icon: Award,
      label: 'Top Category',
      value: topCategory?.name || 'N/A',
      sub: topCategory ? `${formatCurrency(topCategory.value)} spent` : '',
      color: 'from-amber-500 to-orange-500',
      bgColor: darkMode ? 'bg-amber-500/10' : 'bg-amber-100',
      textColor: darkMode ? 'text-amber-400' : 'text-amber-600',
    },
    {
      icon: Zap,
      label: 'Biggest Expense',
      value: biggestExpense ? formatCurrency(biggestExpense.amount) : 'N/A',
      sub: biggestExpense ? biggestExpense.description : '',
      color: 'from-red-500 to-rose-500',
      bgColor: darkMode ? 'bg-red-500/10' : 'bg-red-100',
      textColor: darkMode ? 'text-red-400' : 'text-red-600',
    },
    {
      icon: expenseDiff !== null && expenseDiff > 0 ? TrendingUp : TrendingDown,
      label: 'Month Change',
      value: expenseDiff !== null ? `${expenseDiff > 0 ? '+' : ''}${expenseDiff}%` : 'N/A',
      sub: currMonth && prevMonth ? `${prevMonth.label} → ${currMonth.label}` : 'Not enough data',
      color: expenseDiff !== null && expenseDiff > 0 ? 'from-red-500 to-rose-500' : 'from-emerald-500 to-teal-500',
      bgColor: expenseDiff !== null && expenseDiff > 0 ? (darkMode ? 'bg-red-500/10' : 'bg-red-100') : (darkMode ? 'bg-emerald-500/10' : 'bg-emerald-100'),
      textColor: expenseDiff !== null && expenseDiff > 0 ? (darkMode ? 'text-red-400' : 'text-red-600') : (darkMode ? 'text-emerald-400' : 'text-emerald-600'),
    },
    {
      icon: Target,
      label: 'Savings Rate',
      value: `${savingsRate}%`,
      sub: savingsRate >= 20 ? 'On track!' : 'Below target',
      color: 'from-violet-500 to-indigo-500',
      bgColor: darkMode ? 'bg-violet-500/10' : 'bg-violet-100',
      textColor: darkMode ? 'text-violet-400' : 'text-violet-600',
    },
  ];

  const gridColor = darkMode ? 'rgba(71, 85, 105, 0.2)' : 'rgba(226, 232, 240, 0.5)';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div className="space-y-6">
      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {insightCards.map(card => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={`rounded-3xl p-6 border-2 transition-all duration-300 hover:shadow-lg ${
              darkMode ? 'bg-slate-900/50 border-slate-700 hover:border-slate-600' : 'bg-white border-slate-200 hover:border-slate-300'
            }`}>
              <div className={`${card.bgColor} p-3 rounded-2xl w-fit mb-4`}>
                <Icon className={`w-5 h-5 ${card.textColor}`} />
              </div>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{card.value}</p>
              <p className={`text-xs font-semibold mt-1 ${card.textColor}`}>{card.label}</p>
              <p className={`text-xs mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Monthly Comparison Chart */}
      <div className={`rounded-3xl p-8 border-2 ${darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="mb-8">
          <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Monthly Comparison</h3>
          <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>Income vs Expenses per month</p>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={monthly} margin={{ top: 5, right: 30, left: 0, bottom: 0 }} barGap={8}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis dataKey="label" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
            <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} name="income" />
            <Bar dataKey="expenses" fill="#ef4444" radius={[8, 8, 0, 0]} name="expenses" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Breakdown */}
      <div className={`rounded-3xl p-8 border-2 ${darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className="mb-8">
          <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Category Breakdown</h3>
          <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>All-time spending by category</p>
        </div>
        <div className="space-y-4">
          {byCategory.map((item, i) => {
            const total = byCategory.reduce((s, d) => s + d.value, 0);
            const pct = Math.round((item.value / total) * 100);
            return (
              <div key={item.name} className="flex items-center gap-4">
                <span className={`text-sm font-bold w-6 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>{i + 1}</span>
                <span className={`text-sm flex-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{item.name}</span>
                <div className={`flex-1 max-w-32 h-2 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                  <div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" style={{ width: `${pct}%` }} />
                </div>
                <span className={`text-sm font-bold w-12 text-right ${darkMode ? 'text-white' : 'text-slate-900'}`}>{pct}%</span>
                <span className={`text-sm font-bold w-20 text-right ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{formatCurrency(item.value)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
