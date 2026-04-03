import { useSelector } from 'react-redux';
import { TrendingUp, TrendingDown, Zap, Target } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useTheme } from '../../hooks/useTheme';

export default function SummaryCards() {
  const { darkMode } = useTheme();
  const transactions = useSelector(s => s.transactions.items);

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  const cards = [
    {
      title: 'Balance',
      amount: formatCurrency(balance),
      icon: Zap,
      gradient: 'from-blue-600 to-blue-400',
      bgColor: darkMode ? 'bg-blue-500/10' : 'bg-blue-100',
      textColor: darkMode ? 'text-blue-400' : 'text-blue-600',
      position: 'col-span-2 row-span-2',
      size: 'large',
      trend: '+12.5%',
      trendColor: 'text-emerald-400'
    },
    {
      title: 'Income',
      amount: formatCurrency(totalIncome),
      icon: TrendingUp,
      gradient: 'from-emerald-600 to-emerald-400',
      bgColor: darkMode ? 'bg-emerald-500/10' : 'bg-emerald-100',
      textColor: darkMode ? 'text-emerald-400' : 'text-emerald-600',
      position: 'col-span-1',
      size: 'small',
      trend: '+8.2%',
      trendColor: 'text-emerald-400'
    },
    {
      title: 'Expenses',
      amount: formatCurrency(totalExpenses),
      icon: TrendingDown,
      gradient: 'from-red-600 to-red-400',
      bgColor: darkMode ? 'bg-red-500/10' : 'bg-red-100',
      textColor: darkMode ? 'text-red-400' : 'text-red-600',
      position: 'col-span-1',
      size: 'small',
      trend: '-3.1%',
      trendColor: 'text-emerald-400'
    },
    {
      title: 'Savings Rate',
      amount: `${savingsRate}%`,
      icon: Target,
      gradient: 'from-purple-600 to-purple-400',
      bgColor: darkMode ? 'bg-purple-500/10' : 'bg-purple-100',
      textColor: darkMode ? 'text-purple-400' : 'text-purple-600',
      position: 'col-span-1',
      size: 'small',
      trend: 'Healthy',
      trendColor: 'text-emerald-400'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Premium Header Section */}
      <div className={`rounded-2xl p-8 md:p-10 overflow-hidden relative border ${
        darkMode 
          ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700/50' 
          : 'bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50 border-slate-200'
      }`}>
        <div className="absolute inset-0 opacity-10">
          <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl ${darkMode ? 'bg-blue-500' : 'bg-blue-400'}`} />
          <div className={`absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl ${darkMode ? 'bg-purple-500' : 'bg-purple-300'}`} />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-8">
            <div>
              <p className={`text-sm font-semibold mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>Welcome back</p>
              <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Financial Overview
              </h1>
            </div>
            <div className="text-right">
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Last updated today</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className={`rounded-xl p-4 border backdrop-blur-md ${
              darkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/60 border-white/40'
            }`}>
              <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Total Balance</p>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{formatCurrency(balance)}</p>
              <p className={`text-xs mt-2 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>↑ 12.5% from last month</p>
            </div>
            <div className={`rounded-xl p-4 border backdrop-blur-md ${
              darkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/60 border-white/40'
            }`}>
              <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Total Income</p>
              <p className={`text-2xl font-bold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>{formatCurrency(totalIncome)}</p>
              <p className={`text-xs mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Across all sources</p>
            </div>
            <div className={`rounded-xl p-4 border backdrop-blur-md ${
              darkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/60 border-white/40'
            }`}>
              <p className={`text-xs font-medium mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Total Expenses</p>
              <p className={`text-2xl font-bold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>{formatCurrency(totalExpenses)}</p>
              <p className={`text-xs mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>This period</p>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-max">
        {cards.map((card) => {
          const Icon = card.icon;
          const isLarge = card.size === 'large';

          return (
            <div
              key={card.title}
              className={`${card.position} rounded-2xl p-6 md:p-8 border transition-all duration-300 hover:shadow-xl group cursor-pointer ${
                darkMode
                  ? `bg-slate-900/50 border-slate-700/50 hover:border-slate-600/50 hover:bg-slate-800/50`
                  : `bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50`
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`${card.bgColor} p-3 rounded-xl group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${card.textColor}`} />
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${card.bgColor} ${card.textColor}`}>
                  {card.title}
                </span>
              </div>

              {isLarge ? (
                <div>
                  <p className={`text-5xl font-black tracking-tight mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {card.amount}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${card.gradient}`} />
                    <span className={`text-xs font-semibold ${card.trendColor}`}>{card.trend}</span>
                  </div>
                </div>
              ) : (
                <div>
                  <p className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {card.amount}
                  </p>
                  <p className={`text-xs font-semibold ${card.trendColor}`}>{card.trend}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
