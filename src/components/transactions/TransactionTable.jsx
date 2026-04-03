import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Check, X, Pencil, Trash2, ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react';
import { deleteTransaction, addTransaction, updateTransaction } from '../../features/transactions/transactionsSlice';
import { useFilteredTransactions } from '../../hooks/useFilteredTransactions';
import { useTheme } from '../../hooks/useTheme';
import { CATEGORY_COLORS, CATEGORIES } from '../../data/mockTransactions';
import { formatCurrencyFull } from '../../utils/formatCurrency';
import { exportToCSV } from '../../utils/exportCSV';
import { getThemeColors } from '../../utils/themeColors';
import Badge from '../ui/Badge';
import EmptyState from '../ui/EmptyState';

const emptyForm = { description: '', amount: '', category: 'Food & Dining', type: 'expense', date: new Date().toISOString().slice(0, 10) };

export default function TransactionTable() {
  const dispatch = useDispatch();
  const role = useSelector(s => s.role.current);
  const { darkMode } = useTheme();
  const colors = getThemeColors(darkMode);
  const filtered = useFilteredTransactions();
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showAddRow, setShowAddRow] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) e.amount = 'Invalid';
    if (!form.date) e.date = 'Required';
    return e;
  };

  const handleEdit = (t) => {
    setEditingId(t.id);
    setForm({ ...t, amount: String(t.amount) });
    setErrors({});
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const payload = { ...form, amount: parseFloat(form.amount) };
    dispatch(updateTransaction(payload));
    setEditingId(null);
    setForm(emptyForm);
    setErrors({});
  };

  const handleAddNew = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const payload = { ...form, amount: parseFloat(form.amount), id: Date.now().toString() };
    dispatch(addTransaction(payload));
    setShowAddRow(false);
    setForm(emptyForm);
    setErrors({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setShowAddRow(false);
    setForm(emptyForm);
    setErrors({});
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) dispatch(deleteTransaction(id));
  };

  const EditableCell = ({ value, field, type = 'text', options = null }) => {
    const isEditing = editingId || showAddRow;
    if (!isEditing) return <span className="text-sm text-white">{value}</span>;

    if (options) {
      return (
        <select
          value={form[field]}
          onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          className="w-full border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white outline-none"
          style={{ background: 'rgba(15, 23, 42, 0.9)' }}
        >
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    }

    return (
      <input
        type={type}
        value={form[field]}
        onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
        className={`w-full border rounded-lg px-2 py-1.5 text-xs text-white outline-none ${
          errors[field] ? 'border-red-500/50' : 'border-white/10'
        }`}
        style={{ background: 'rgba(15, 23, 42, 0.9)' }}
      />
    );
  };

  return (
    <>
      <div className={`rounded-3xl overflow-hidden border-2 ${darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-white border-slate-200'}`}>
        <div className={`flex items-center justify-between px-8 py-6 border-b-2 ${darkMode ? 'border-slate-700 bg-slate-800/50' : 'border-slate-200 bg-slate-50'}`}>
          <div>
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Transactions</h3>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-600'}`}>{filtered.length} record{filtered.length !== 1 ? 's' : ''}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportToCSV(filtered)}
              className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium border-2 transition-all ${darkMode ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-300 hover:border-slate-600' : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300'}`}
            >
              📥 Export
            </button>
            {role === 'admin' && (
              <button
                onClick={() => { setShowAddRow(true); setForm(emptyForm); setErrors({}); }}
                disabled={showAddRow || editingId}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold border-2 transition-all ${darkMode ? 'bg-blue-600 border-blue-500 text-white hover:bg-blue-500' : 'bg-blue-600 border-blue-500 text-white hover:bg-blue-700'} disabled:opacity-50`}
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 && !showAddRow ? (
          <EmptyState title="No transactions found" description="Try adjusting your search or filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${colors.borderLight}`}>
                  {['Date', 'Description', 'Category', 'Type', 'Amount', ...(role === 'admin' ? ['Actions'] : [])].map(h => (
                    <th key={h} className={`text-left text-xs font-semibold uppercase tracking-wider px-6 py-3 ${colors.textTertiary}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className={`divide-y ${darkMode ? 'divide-white/[0.03]' : 'divide-slate-100'}`}>
                {/* Add new row */}
                {showAddRow && role === 'admin' && (
                  <tr className={`transition-colors ${darkMode ? 'bg-violet-500/5 hover:bg-violet-500/10' : 'bg-violet-50 hover:bg-violet-100'}`}>
                    <td className="px-6 py-3">
                      <input
                        type="date"
                        value={form.date}
                        onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                        className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none transition-all ${colors.borderInput} ${colors.text}`}
                        style={{ background: colors.inputBg }}
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-0.5">{errors.date}</p>}
                    </td>
                    <td className="px-6 py-3">
                      <input
                        type="text"
                        placeholder="Description"
                        value={form.description}
                        onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                        className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none transition-all ${colors.borderInput} ${colors.text}`}
                        style={{ background: colors.inputBg }}
                      />
                      {errors.description && <p className="text-red-400 text-xs mt-0.5">{errors.description}</p>}
                    </td>
                    <td className="px-6 py-3">
                      <select
                        value={form.category}
                        onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                        className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none ${colors.borderInput} ${colors.text}`}
                        style={{ background: colors.inputBg }}
                      >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </td>
                    <td className="px-6 py-3">
                      <select
                        value={form.type}
                        onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                        className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none ${colors.borderInput} ${colors.text}`}
                        style={{ background: colors.inputBg }}
                      >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                      </select>
                    </td>
                    <td className="px-6 py-3">
                      <input
                        type="number"
                        placeholder="0.00"
                        value={form.amount}
                        onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                        className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none transition-all ${colors.borderInput} ${colors.text}`}
                        style={{ background: colors.inputBg }}
                        min="0.01"
                        step="0.01"
                      />
                      {errors.amount && <p className="text-red-400 text-xs mt-0.5">{errors.amount}</p>}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={handleAddNew}
                          className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                          title="Save"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                          title="Cancel"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}

                {/* Existing rows */}
                {filtered.map(t => (
                  <tr key={t.id} className={`transition-colors group ${editingId === t.id ? darkMode ? 'bg-violet-500/5' : 'bg-violet-50' : colors.hoverBg}`}>
                    <td className="px-6 py-4">
                      {editingId === t.id ? (
                        <input
                          type="date"
                          value={form.date}
                          onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                          className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none ${colors.borderInput} ${colors.text}`}
                          style={{ background: colors.inputBg }}
                        />
                      ) : (
                        <span className={`text-sm ${colors.textSecondary}`}>{t.date}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${t.type === 'income' ? 'bg-emerald-500/10' : 'bg-red-500/10'}`}>
                          {t.type === 'income'
                            ? <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                            : <ArrowDownLeft className="w-4 h-4 text-red-400" />
                          }
                        </div>
                        {editingId === t.id ? (
                          <input
                            type="text"
                            value={form.description}
                            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                            className={`flex-1 rounded-lg px-2 py-1.5 text-xs outline-none transition-all ${colors.borderInput} ${colors.text}`}
                            style={{ background: colors.inputBg }}
                          />
                        ) : (
                          <span className={`text-sm font-medium ${colors.text}`}>{t.description}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {editingId === t.id ? (
                        <select
                          value={form.category}
                          onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                          className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none ${colors.borderInput} ${colors.text}`}
                          style={{ background: colors.inputBg }}
                        >
                          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      ) : (
                        <span className={`flex items-center gap-1.5 text-xs ${colors.textSecondary}`}>
                          <span className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[t.category] || '#6366f1' }} />
                          {t.category}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingId === t.id ? (
                        <select
                          value={form.type}
                          onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                          className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none ${colors.borderInput} ${colors.text}`}
                          style={{ background: colors.inputBg }}
                        >
                          <option value="income">Income</option>
                          <option value="expense">Expense</option>
                        </select>
                      ) : (
                        <Badge variant={t.type}>{t.type}</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {editingId === t.id ? (
                        <input
                          type="number"
                          value={form.amount}
                          onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                          className={`w-full rounded-lg px-2 py-1.5 text-xs outline-none transition-all ${colors.borderInput} ${colors.text}`}
                          style={{ background: colors.inputBg }}
                          min="0.01"
                          step="0.01"
                        />
                      ) : (
                        <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                          {t.type === 'income' ? '+' : '-'}{formatCurrencyFull(t.amount)}
                        </span>
                      )}
                    </td>
                    {role === 'admin' && (
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          {editingId === t.id ? (
                            <>
                              <button
                                onClick={handleSave}
                                className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                                title="Save"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={handleCancel}
                                className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                                title="Cancel"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={() => handleEdit(t)}
                                disabled={showAddRow}
                                className={`p-1.5 rounded-lg transition-colors disabled:opacity-50 opacity-0 group-hover:opacity-100 ${darkMode ? 'hover:bg-violet-500/10 text-slate-500 hover:text-violet-400' : 'hover:bg-violet-100 text-slate-600 hover:text-violet-700'}`}
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDelete(t.id)}
                                disabled={showAddRow}
                                className={`p-1.5 rounded-lg transition-colors disabled:opacity-50 opacity-0 group-hover:opacity-100 ${darkMode ? 'hover:bg-red-500/10 text-slate-500 hover:text-red-400' : 'hover:bg-red-100 text-slate-600 hover:text-red-700'}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
