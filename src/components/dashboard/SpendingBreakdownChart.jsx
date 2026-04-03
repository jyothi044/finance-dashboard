import { useSelector } from 'react-redux';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../hooks/useTheme';
import { groupByCategory } from '../../utils/groupByCategory';
import { CATEGORY_COLORS } from '../../data/mockTransactions';
import { formatCurrency } from '../../utils/formatCurrency';
import EmptyState from '../ui/EmptyState';

const CustomTooltip = ({ active, payload, darkMode }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className={`rounded-2xl p-3 shadow-lg border-2 ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
      <p className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{d.name}</p>
      <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{formatCurrency(d.value)}</p>
    </div>
  );
};

export default function SpendingBreakdownChart() {
  const { darkMode } = useTheme();
  const transactions = useSelector(s => s.transactions.items);
  const data = groupByCategory(transactions);

  if (!data.length) return <EmptyState title="No spending data" />;

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className={`rounded-3xl p-8 border-2 ${darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white border-slate-200'}`}>
      <div className="mb-8">
        <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Spending</h3>
        <p className={`text-sm mt-2 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>By category</p>
      </div>

      <div className="w-full h-56 flex-shrink-0 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={2}
              dataKey="value"
              animationDuration={800}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#6366f1'} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip darkMode={darkMode} />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {data.slice(0, 6).map((item) => {
          const pct = Math.round((item.value / total) * 100);
          return (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[item.name] || '#6366f1' }} />
                <span className={`truncate ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{item.name}</span>
              </div>
              <span className={`font-bold flex-shrink-0 ml-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
