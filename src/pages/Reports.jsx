import { useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { useTheme } from '../context/ThemeContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

export function Reports() {
    const { income, expenses, totalIncome, totalExpenses, balance, formatCurrency } = useBudget();
    const { theme } = useTheme();

    const isDark = theme === 'dark';
    const gridColor = isDark ? '#27272a' : '#e4e4e7'; // zinc-800 : zinc-200
    const axisColor = isDark ? '#71717a' : '#a1a1aa'; // zinc-500 : zinc-400
    const tooltipBg = isDark ? '#0f172a' : '#ffffff';
    const tooltipBorder = isDark ? '#1e293b' : '#e4e4e7';
    const tooltipText = isDark ? '#f8fafc' : '#0f172a';

    // Data for Expense Donut Chart
    const expenseData = useMemo(() => {
        return expenses.map(item => ({
            name: item.name,
            value: Number(item.amount),
            color: item.color || '#e11d48'
        })).filter(item => item.value > 0);
    }, [expenses]);

    // Data for Overview Bar Chart
    const overviewData = useMemo(() => [
        { name: 'Income', amount: totalIncome, fill: '#10b981' },
        { name: 'Expenses', amount: totalExpenses, fill: '#f43f5e' },
        { name: 'Net', amount: balance, fill: balance >= 0 ? '#3b82f6' : '#e11d48' }
    ], [totalIncome, totalExpenses, balance]);

    const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0;

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 p-3 rounded-lg shadow-xl">
                    <p className="text-zinc-900 dark:text-zinc-200 font-medium text-sm mb-1">{label || payload[0].name}</p>
                    <p className="text-zinc-600 dark:text-zinc-400 text-xs">
                        {formatCurrency(payload[0].value)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Financial Reports</h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Deep dive into your financial health</p>
            </header>

            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-lg shadow-sm">
                    <h3 className="text-zinc-600 dark:text-zinc-400 text-xs font-medium uppercase tracking-wider mb-2">Savings Rate</h3>
                    <div className="flex items-baseline gap-2">
                        <span className={`text-3xl font-bold ${Number(savingsRate) >= 20 ? 'text-emerald-500 dark:text-emerald-400' : 'text-zinc-900 dark:text-zinc-200'}`}>
                            {savingsRate}%
                        </span>
                        <span className="text-zinc-500 text-sm">of income saved</span>
                    </div>
                </div>
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-lg shadow-sm">
                    <h3 className="text-zinc-600 dark:text-zinc-400 text-xs font-medium uppercase tracking-wider mb-2">Largest Expense</h3>
                    <div className="flex flex-col">
                        {expenses.length > 0 ? (
                            <>
                                <span className="text-xl font-semibold text-zinc-900 dark:text-zinc-200 truncate">
                                    {expenses.reduce((prev, current) => (Number(prev.amount) > Number(current.amount)) ? prev : current).name}
                                </span>
                                <span className="text-zinc-500 text-sm">
                                    {formatCurrency(expenses.reduce((prev, current) => (Number(prev.amount) > Number(current.amount)) ? prev : current).amount)}
                                </span>
                            </>
                        ) : (
                            <span className="text-zinc-500">N/A</span>
                        )}
                    </div>
                </div>
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-lg shadow-sm">
                    <h3 className="text-zinc-600 dark:text-zinc-400 text-xs font-medium uppercase tracking-wider mb-2">Income Sources</h3>
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-200">{income.length}</span>
                        <span className="text-zinc-500 text-sm">active streams</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Expense Breakdown Donut */}
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-200 mb-6">Expense Distribution</h3>
                    {expenseData.length > 0 ? (
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={expenseData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke={isDark ? '#18181b' : '#ffffff'}
                                    >
                                        {expenseData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={2} />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                        iconType="circle"
                                        formatter={(value) => <span className="text-zinc-500 dark:text-zinc-400 text-xs ml-1">{value}</span>}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <div className="h-64 flex items-center justify-center text-zinc-600 dark:text-zinc-400">
                            No expense data available
                        </div>
                    )}
                </div>

                {/* Overview Bar Chart */}
                <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-200 mb-6">Financial Overview</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={overviewData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    stroke={axisColor}
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke={axisColor}
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `${value / 1000}k`}
                                />
                                <Tooltip
                                    cursor={{ fill: isDark ? '#27272a' : '#f4f4f5' }}
                                    contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, color: tooltipText }}
                                />
                                <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                                    {overviewData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
