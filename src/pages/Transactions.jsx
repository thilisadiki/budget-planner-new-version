import { useState, useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Filter } from 'lucide-react';

export function Transactions() {
    const { income, expenses, formatCurrency } = useBudget();
    const [filterType, setFilterType] = useState('all'); // all, income, expense
    const [searchQuery, setSearchQuery] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'amount', direction: 'desc' });

    const allTransactions = useMemo(() => {
        const incomeItems = income.map(i => ({ ...i, type: 'income' }));
        const expenseItems = expenses.map(e => ({ ...e, type: 'expense' }));
        return [...incomeItems, ...expenseItems];
    }, [income, expenses]);

    const filteredData = useMemo(() => {
        let data = allTransactions;

        // Filter by Type
        if (filterType !== 'all') {
            data = data.filter(item => item.type === filterType);
        }

        // Search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            data = data.filter(item => item.name.toLowerCase().includes(query));
        }

        // Sort
        return data.sort((a, b) => {
            if (sortConfig.key === 'amount') {
                return sortConfig.direction === 'asc'
                    ? Number(a.amount) - Number(b.amount)
                    : Number(b.amount) - Number(a.amount);
            }
            if (sortConfig.key === 'name') {
                return sortConfig.direction === 'asc'
                    ? a.name.localeCompare(b.name)
                    : b.name.localeCompare(a.name);
            }
            return 0;
        });
    }, [allTransactions, filterType, searchQuery, sortConfig]);

    const handleSort = (key) => {
        setSortConfig(current => ({
            key,
            direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Transactions</h2>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Manage and review all income and expense items</p>
                </div>
            </header>

            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden shadow-sm">
                {/* Controls */}
                <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-md px-3 py-2 w-full md:w-64">
                        <Search size={16} className="text-zinc-500 dark:text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search transactions..."
                            aria-label="Search transactions"
                            className="bg-transparent border-none text-sm text-zinc-900 dark:text-zinc-200 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none w-full"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <div className="flex bg-zinc-50 dark:bg-zinc-950 rounded-md p-1 border border-zinc-200 dark:border-zinc-800">
                            <button
                                onClick={() => setFilterType('all')}
                                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${filterType === 'all' ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300'}`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => setFilterType('income')}
                                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${filterType === 'income' ? 'bg-emerald-500/10 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300'}`}
                            >
                                Income
                            </button>
                            <button
                                onClick={() => setFilterType('expense')}
                                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${filterType === 'expense' ? 'bg-rose-500/10 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300'}`}
                            >
                                Expenses
                            </button>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-zinc-50 dark:bg-zinc-950/50 text-zinc-600 dark:text-zinc-400 uppercase tracking-wider text-xs border-b border-zinc-200 dark:border-zinc-800">
                            <tr>
                                <th
                                    className="px-6 py-4 font-medium cursor-pointer hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors"
                                    onClick={() => handleSort('name')}
                                >
                                    <div className="flex items-center gap-2">
                                        Name
                                        <ArrowUpDown size={12} />
                                    </div>
                                </th>
                                <th className="px-6 py-4 font-medium">Type</th>
                                <th
                                    className="px-6 py-4 font-medium cursor-pointer hover:text-zinc-900 dark:hover:text-zinc-300 transition-colors text-right"
                                    onClick={() => handleSort('amount')}
                                >
                                    <div className="flex items-center justify-end gap-2">
                                        Amount
                                        <ArrowUpDown size={12} />
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                            {filteredData.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="px-6 py-12 text-center text-zinc-600 dark:text-zinc-400">
                                        No transactions found matching your criteria.
                                    </td>
                                </tr>
                            ) : (
                                filteredData.map((item) => (
                                    <tr key={item.id} className="group hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                                        <td className="px-6 py-4 text-zinc-900 dark:text-zinc-200 font-medium">
                                            {item.name}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${item.type === 'income'
                                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                                                : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20'
                                                }`}>
                                                {item.type === 'income' ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
                                                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`font-medium ${item.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-900 dark:text-zinc-200'
                                                }`}>
                                                {item.type === 'expense' && '- '}
                                                {formatCurrency(item.amount)}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/30 text-xs text-zinc-600 dark:text-zinc-400 flex justify-between">
                    <span>Showing {filteredData.length} entries</span>
                    <span>Sorted by {sortConfig.key} ({sortConfig.direction})</span>
                </div>
            </div>
        </div>
    );
}
