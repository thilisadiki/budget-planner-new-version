import { useState } from 'react';
import { Plus, Trash2, DollarSign, Wallet, Pencil, Check, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useBudget } from '../context/BudgetContext';

// Utility for class merging
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const PRESET_COLORS = [
    '#dc2626', '#ea580c', '#d97706', '#65a30d', '#059669', '#0891b2',
    '#2563eb', '#7c3aed', '#db2777', '#e11d48'
];

export function BudgetList({ title, items, onAdd, onRemove, type = 'income' }) {
    const { formatCurrency, CURRENCIES, currency, editIncome, editExpense, clearIncome, clearExpenses } = useBudget();
    const [newName, setNewName] = useState('');
    const [newAmount, setNewAmount] = useState('');
    const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[Math.floor(Math.random() * PRESET_COLORS.length)]);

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
            color: selectedColor,
            type
        });

        setNewName('');
        setNewAmount('');
        setSelectedColor(PRESET_COLORS[Math.floor(Math.random() * PRESET_COLORS.length)]);
    };

    const currencySymbol = CURRENCIES[currency]?.symbol || '$';

    return (
        <div className="bg-slate-900/50 rounded-lg border border-slate-800 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-100">{title}</h2>
                <div className="flex items-center gap-4">
                    {items.length > 0 && (
                        <button
                            onClick={handleClearAll}
                            className="text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-400/10 px-2 py-1 rounded transition-colors flex items-center gap-1"
                        >
                            <Trash2 size={12} /> Clear All
                        </button>
                    )}
                    <span className="text-slate-400 text-sm">{items.length} items</span>
                </div>
            </div>

            <div className="space-y-4 mb-8">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="group flex items-center justify-between p-3 rounded-md bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
                    >
                        {editingId === item.id ? (
                            <div className="flex items-center gap-2 flex-1 mr-2">
                                <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full"
                                    autoFocus
                                />
                                <input
                                    type="number"
                                    value={editAmount}
                                    onChange={(e) => setEditAmount(e.target.value)}
                                    className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-24"
                                />
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-3 h-3 rounded-sm opacity-90"
                                    style={{ backgroundColor: item.color }}
                                />
                                <span className="font-medium text-slate-200">{item.name}</span>
                            </div>
                        )}

                        <div className="flex items-center gap-4">
                            {editingId === item.id ? (
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => saveEditing(item.id)}
                                        className="p-1.5 text-emerald-400 hover:bg-emerald-400/10 rounded transition-all"
                                    >
                                        <Check size={16} />
                                    </button>
                                    <button
                                        onClick={cancelEditing}
                                        className="p-1.5 text-slate-400 hover:bg-slate-700 rounded transition-all"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <span className="font-semibold text-slate-100">{formatCurrency(Number(item.amount))}</span>
                                    <div className="flex items-center opacity-0 group-hover:opacity-100 transition-all gap-1">
                                        <button
                                            onClick={() => startEditing(item)}
                                            className="p-1.5 text-slate-500 hover:text-indigo-400 hover:bg-indigo-400/10 rounded transition-all"
                                        >
                                            <Pencil size={15} />
                                        </button>
                                        <button
                                            onClick={() => onRemove(item.id)}
                                            className="p-1.5 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded transition-all"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                ))}

                {items.length === 0 && (
                    <div className="text-center py-8 text-slate-500 text-sm">
                        No items yet. Add one below!
                    </div>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-slate-800">
                <div className="grid grid-cols-2 gap-3">
                    <input
                        type="text"
                        placeholder="Name (e.g. Rent)"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="bg-slate-950 border border-slate-800 rounded-md px-4 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 placeholder:text-slate-600 focus:border-indigo-900"
                    />
                    <div className="relative">
                        <div className="absolute left-3 top-2.5 text-slate-600 text-xs font-bold">{currencySymbol}</div>
                        <input
                            type="number"
                            placeholder="0.00"
                            value={newAmount}
                            onChange={(e) => setNewAmount(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded-md pl-8 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 placeholder:text-slate-600 focus:border-indigo-900"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex-1 flex gap-1.5 overflow-x-auto pb-2 scrollbar-hide mask-gradient">
                        {PRESET_COLORS.map(color => (
                            <button
                                key={color}
                                type="button"
                                onClick={() => setSelectedColor(color)}
                                className={cn(
                                    "w-5 h-5 rounded-sm border transition-all",
                                    selectedColor === color ? "border-white" : "border-transparent opacity-60 hover:opacity-100"
                                )}
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                    <button
                        type="submit"
                        className="px-4 py-2 bg-slate-100 text-slate-900 rounded-md font-medium text-sm hover:bg-white transition-all flex items-center gap-2"
                    >
                        <Plus size={16} /> Add
                    </button>
                </div>
            </form>
        </div>
    );
}
