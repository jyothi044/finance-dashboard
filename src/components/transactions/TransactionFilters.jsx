import { useDispatch, useSelector } from 'react-redux';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { getThemeColors } from '../../utils/themeColors';
import { setSearch, setCategory, setType, setSortBy, resetFilters } from '../../features/filters/filtersSlice';
import { CATEGORIES } from '../../data/mockTransactions';

export default function TransactionFilters() {
  const dispatch = useDispatch();
  const { darkMode } = useTheme();
  const colors = getThemeColors(darkMode);
  const { search, category, type, sortBy } = useSelector(s => s.filters);
  const hasFilters = search || category !== 'All' || type !== 'All' || sortBy !== 'date-desc';

  return (
    <div className={`rounded-3xl p-6 space-y-4 border-2 transition-all ${darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white border-slate-200'}`}>
      <div className="flex items-center gap-2 mb-2">
        <SlidersHorizontal className={`w-4 h-4 ${colors.textSecondary}`} />
        <span className={`text-sm font-semibold ${colors.text}`}>Filters</span>
        {hasFilters && (
          <button
            onClick={() => dispatch(resetFilters())}
            className={`ml-auto flex items-center gap-1 text-xs transition-colors ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
          >
            <X className="w-3 h-3" /> Clear all
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${colors.textSecondary}`} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={e => dispatch(setSearch(e.target.value))}
            className={`w-full rounded-2xl pl-9 pr-4 py-2.5 text-sm outline-none border-2 transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500 focus:border-slate-600' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300'}`}
          />
        </div>

        {/* Category */}
        <select
          value={category}
          onChange={e => dispatch(setCategory(e.target.value))}
          className={`rounded-2xl px-3 py-2.5 text-sm outline-none border-2 transition-all cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        {/* Type */}
        <select
          value={type}
          onChange={e => dispatch(setType(e.target.value))}
          className={`rounded-2xl px-3 py-2.5 text-sm outline-none border-2 transition-all cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
        >
          <option value="All">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => dispatch(setSortBy(e.target.value))}
          className={`rounded-2xl px-3 py-2.5 text-sm outline-none border-2 transition-all cursor-pointer ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>
      </div>
    </div>
  );
}
