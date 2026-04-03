import { useTheme } from '../hooks/useTheme';
import InsightsSection from '../components/insights/InsightsSection';

export default function Insights() {
  const { darkMode } = useTheme();

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Insights</h1>
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>Understand your spending patterns and financial health</p>
      </div>
      <InsightsSection />
    </div>
  );
}
