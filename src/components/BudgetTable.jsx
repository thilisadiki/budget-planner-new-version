import { useState } from 'react';
import { Plus, Trash2, Pencil, Check, X, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';

export function BudgetTable({ title, items, onAdd, onRemove, type = 'income' }) {
    const { formatCurrency, CURRENCIES, currency, editIncome, editExpense, clearIncome, clearExpenses } = useBudget();

    // New Item State
    const [newName, setNewName] = useState('');
    const [newAmount, setNewAmount] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    // Edit State
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');
    const [editAmount, setEditAmount] = useState('');

    const startEditing = (item) => {
        setEditingId(item.id);
        setEditName(item.name);
        setEditAmount(item.amount);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditName('');
        setEditAmount('');
    };

    const saveEditing = (id) => {
        if (!editName || !editAmount) return;

        const updates = {
            name: editName,
            amount: parseFloat(editAmount)
        };

        if (type === 'income') {
            editIncome(id, updates);
        } else {
            editExpense(id, updates);
        }
        cancelEditing();
    };

    const handleClearAll = () => {
        if (window.confirm(`Are you sure you want to clear all ${items.length} ${title.toLowerCase()}? This cannot be undone.`)) {
            if (type === 'income') {
                clearIncome();
            } else {
                clearExpenses();
            }
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newName || !newAmount) return;

        onAdd({
            name: newName,
            amount: parseFloat(newAmount),
            // Default colors for now since we removed the picker for simplicity in the table view, 
            // or we could assign random/semantic colors behind the scenes.
            // Let's stick to semantic colors based on type for the professional look? 
            // Actually, the context expects a color. Let's auto-assign one for now or keep it simple.
            color: type === 'income' ? '#10b981' : '#f43f5e',
            type
        });

        setNewName('');
        setNewAmount('');
        setIsAdding(false);
    };

    return (
        <div className="flex flex-col h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden shadow-sm">
            {/* Header */}
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-900/50">
                <div className="flex items-center gap-2">
                    {type === 'income' ? <ArrowUpCircle className="text-emerald-500" size={18} /> : <ArrowDownCircle className="text-rose-500" size={18} />}
                    <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">{title}</h2>
                </div>
                <div className="flex items-center gap-2">
                    {items.length > 0 && (
                        <button
                            onClick={handleClearAll}
                            className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 px-3 py-1.5 rounded transition-colors flex items-center gap-1.5"
                        >
                            <Trash2 size={13} /> Clear
                        </button>
                    )}
                    <button
                        onClick={() => setIsAdding(!isAdding)}
                        className={`text-xs px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 font-medium ${isAdding ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-300' : 'bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white'}`}
                    >
                        {isAdding ? <X size={13} /> : <Plus size={13} />}
                        {isAdding ? 'Cancel' : 'Add New'}
                    </button>
                </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-2 bg-zinc-50/50 dark:bg-zinc-900/50 text-xs font-medium text-zinc-600 dark:text-zinc-400 border-b border-zinc-200 dark:border-zinc-800 uppercase tracking-wider">
                <div className="col-span-6">Name</div>
                <div className="col-span-4 text-right">Amount</div>
                <div className="col-span-2 text-right">Actions</div>
            </div>

            {/* Table Body */}
            <div className="flex-1 overflow-y-auto">
                {isAdding && (
                    <form onSubmit={handleSubmit} className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/20 animate-in slide-in-from-top-2 duration-200">
                        <div className="col-span-6">
                            <input
                                autoFocus
                                type="text"
                                placeholder="Description"
                                aria-label="New Item Name"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-1 text-sm text-zinc-900 dark:text-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                        <div className="col-span-4">
                            <input
                                type="number"
                                placeholder="0.00"
                                aria-label="New Item Amount"
                                value={newAmount}
                                onChange={(e) => setNewAmount(e.target.value)}
                                className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 py-1 text-sm text-zinc-900 dark:text-zinc-200 text-right placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-zinc-400 transition-colors"
                            />
                        </div>
                        <div className="col-span-2 flex justify-end">
                            <button type="submit" aria-label="Confirm Add Item" className="text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors">
                                <Check size={16} />
                            </button>
                        </div>
                    </form>
                )}

                {items.length === 0 && !isAdding && (
                    <div className="py-12 text-center text-zinc-600 dark:text-zinc-400 text-sm">
                        No {type} items recorded.
                    </div>
                )}

                {items.map((item) => (
                    <div key={item.id} className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-zinc-100 dark:border-zinc-800/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors group items-center">
                        {editingId === item.id ? (
                            <>
                                <div className="col-span-6">
                                    <input
                                        type="text"
                                        aria-label="Edit Item Name"
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-700 rounded px-2 py-1 text-sm text-zinc-900 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                                        autoFocus
                                    />
                                </div>
                                <div className="col-span-4 text-right">
                                    <input
                                        type="number"
                                        aria-label="Edit Item Amount"
                                        value={editAmount}
                                        onChange={(e) => setEditAmount(e.target.value)}
                                        className="w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-700 rounded px-2 py-1 text-sm text-zinc-900 dark:text-zinc-200 text-right focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600"
                                    />
                                </div>
                                <div className="col-span-2 flex justify-end gap-2">
                                    <button onClick={() => saveEditing(item.id)} aria-label="Save Changes" className="text-emerald-500 hover:text-emerald-400"><Check size={16} /></button>
                                    <button onClick={cancelEditing} aria-label="Cancel Edit" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"><X size={16} /></button>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="col-span-6 flex items-center gap-3">
                                    <div className={`w-1.5 h-1.5 rounded-full ${type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{item.name}</span>
                                </div>
                                <div className="col-span-4 text-right">
                                    <span className="text-sm font-mono text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
                                        {formatCurrency(Number(item.amount))}
                                    </span>
                                </div>
                                <div className="col-span-2 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => startEditing(item)} aria-label={`Edit ${item.name}`} className="text-zinc-400 hover:text-zinc-900 dark:text-zinc-600 dark:hover:text-zinc-300 transition-colors">
                                        <Pencil size={14} />
                                    </button>
                                    <button onClick={() => onRemove(item.id)} aria-label={`Delete ${item.name}`} className="text-zinc-400 hover:text-rose-500 dark:text-zinc-600 dark:hover:text-rose-400 transition-colors">
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
