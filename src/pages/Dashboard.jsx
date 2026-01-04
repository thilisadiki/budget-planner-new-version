import { useBudget } from '../context/BudgetContext';
import { BudgetTable } from '../components/BudgetTable';
import { FlowChart } from '../components/FlowChart';
import { LayoutDashboard } from 'lucide-react';

export function Dashboard() {
    const {
        totalIncome, totalExpenses, balance, income, expenses,
        addIncome, removeIncome, addExpense, removeExpense,
        formatCurrency, currency, setCurrency, CURRENCIES
    } = useBudget();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Financial Overview</h2>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Real-time budget tracking & analysis</p>
                </div>
                <div>
                    <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        aria-label="Select Currency"
                        className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-300 focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-700 font-medium"
                    >
                        {Object.entries(CURRENCIES).map(([code, details]) => (
                            <option key={code} value={code}>{code} - {details.label}</option>
                        ))}
                    </select>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 relative overflow-hidden shadow-sm dark:shadow-none">
                    <h3 className="text-zinc-600 dark:text-zinc-400 text-xs font-medium uppercase tracking-wider mb-1">Total Income</h3>
                    <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">{formatCurrency(totalIncome)}</p>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1 mt-4 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500/80 w-3/4 rounded-full" />
                    </div>
                </div>

                <div className="p-5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 relative overflow-hidden shadow-sm dark:shadow-none">
                    <h3 className="text-zinc-600 dark:text-zinc-400 text-xs font-medium uppercase tracking-wider mb-1">Total Expenses</h3>
                    <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">{formatCurrency(totalExpenses)}</p>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1 mt-4 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-500/80 w-1/2 rounded-full" />
                    </div>
                </div>

                <div className="p-5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 relative overflow-hidden shadow-sm dark:shadow-none">
                    <h3 className="text-zinc-600 dark:text-zinc-400 text-xs font-medium uppercase tracking-wider mb-1">Net Balance</h3>
                    <p className={`text-2xl font-semibold tracking-tight ${balance >= 0 ? 'text-zinc-900 dark:text-zinc-100' : 'text-rose-500 dark:text-rose-400'}`}>
                        {formatCurrency(balance)}
                    </p>
                    <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-1 mt-4 rounded-full overflow-hidden">
                        <div className={`h-full w-full rounded-full ${balance >= 0 ? 'bg-zinc-400' : 'bg-rose-500'}`} />
                    </div>
                </div>
            </div>

            <div className="p-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm dark:shadow-none">
                <FlowChart />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 h-[500px]">
                <BudgetTable
                    title="Income Streams"
                    items={income}
                    onAdd={addIncome}
                    onRemove={removeIncome}
                    type="income"
                />
                <BudgetTable
                    title="Expense Groups"
                    items={expenses}
                    onAdd={addExpense}
                    onRemove={removeExpense}
                    type="expense"
                />
            </div>
        </div>
    );
}
