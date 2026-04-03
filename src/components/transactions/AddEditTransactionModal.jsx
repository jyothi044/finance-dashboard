import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addTransaction, updateTransaction } from '../../features/transactions/transactionsSlice';
import { CATEGORIES } from '../../data/mockTransactions';
import Modal from '../ui/Modal';

const empty = { description: '', amount: '', category: 'Food & Dining', type: 'expense', date: new Date().toISOString().slice(0, 10) };

export default function AddEditTransactionModal({ isOpen, onClose, transaction }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transaction) setForm({ ...transaction, amount: String(transaction.amount) });
    else setForm(empty);
    setErrors({});
  }, [transaction, isOpen]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount';
    if (!form.date) e.date = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const payload = { ...form, amount: parseFloat(form.amount), id: transaction?.id || Date.now().toString() };
    if (transaction) dispatch(updateTransaction(payload));
    else dispatch(addTransaction(payload));
    onClose();
  };

  const field = (label, key, type = 'text', extra = {}) => (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5">{label}</label>
      <input
        type={type}
        value={form[key]}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
        className={`w-full border rounded-xl px-3 py-2.5 text-sm text-white outline-none transition-all
          ${errors[key] ? 'border-red-500/50' : 'border-white/10 focus:border-violet-500/60'}` }
        style={{ background: 'rgba(15, 23, 42, 0.9)' }}
        {...extra}
      />
      {errors[key] && <p className="text-red-400 text-xs mt-1">{errors[key]}</p>}
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={transaction ? 'Edit Transaction' : 'Add Transaction'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {field('Description', 'description', 'text', { placeholder: 'e.g. Grocery Store' })}
        {field('Amount ($)', 'amount', 'number', { placeholder: '0.00', min: '0.01', step: '0.01' })}
        {field('Date', 'date', 'date')}

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Type</label>
          <div className="flex gap-2">
            {['income', 'expense'].map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setForm(f => ({ ...f, type: t }))}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                  form.type === t
                    ? t === 'income' ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-600/20 text-red-400 border border-red-500/30'
                    : 'bg-slate-800/60 text-slate-400 border border-white/5 hover:border-white/10'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Category</label>
          <select
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            className="w-full border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white outline-none focus:border-violet-500/60 transition-all"
            style={{ background: 'rgba(15, 23, 42, 0.9)' }}
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-medium text-slate-400 border border-white/10 hover:border-white/20 hover:text-white transition-all" style={{ background: 'rgba(15, 23, 42, 0.8)' }}>
            Cancel
          </button>
          <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all shadow-lg">
            {transaction ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
