import { SearchX } from 'lucide-react';

export default function EmptyState({ title = 'No data found', description = 'Try adjusting your filters.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
        <SearchX className="w-8 h-8 text-slate-500" />
      </div>
      <p className="text-slate-300 font-medium">{title}</p>
      <p className="text-slate-500 text-sm mt-1">{description}</p>
    </div>
  );
}
