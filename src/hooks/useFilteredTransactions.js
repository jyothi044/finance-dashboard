import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useFilteredTransactions = () => {
  const items = useSelector(s => s.transactions.items);
  const { search, category, type, sortBy, dateRange } = useSelector(s => s.filters);

  return useMemo(() => {
    let result = [...items];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }

    if (category !== 'All') result = result.filter(t => t.category === category);
    if (type !== 'All') result = result.filter(t => t.type === type);

    if (dateRange.from) result = result.filter(t => t.date >= dateRange.from);
    if (dateRange.to) result = result.filter(t => t.date <= dateRange.to);

    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-asc': return a.date.localeCompare(b.date);
        case 'date-desc': return b.date.localeCompare(a.date);
        case 'amount-asc': return a.amount - b.amount;
        case 'amount-desc': return b.amount - a.amount;
        default: return 0;
      }
    });

    return result;
  }, [items, search, category, type, sortBy, dateRange]);
};
