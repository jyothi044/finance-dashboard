import { useTheme } from '../hooks/useTheme';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionTable from '../components/transactions/TransactionTable';

export default function Transactions() {
  const { darkMode } = useTheme();

  return (
    <div className="space-y-4 animate-slide-up">
      <div>
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Transactions</h1>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>Browse, filter, and manage your transactions</p>
      </div>
      <TransactionFilters />
      <TransactionTable />
    </div>
  );
}
