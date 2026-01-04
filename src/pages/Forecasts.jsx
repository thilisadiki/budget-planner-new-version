import { useState, useMemo } from 'react';
import { useBudget } from '../context/BudgetContext';
import { useTheme } from '../context/ThemeContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Coins, TrendingUp } from 'lucide-react';

export function Forecasts() {
    const { balance, formatCurrency } = useBudget();
    const { theme } = useTheme();

    const isDark = theme === 'dark';
    const gridColor = isDark ? '#27272a' : '#e4e4e7';
    const axisColor = isDark ? '#71717a' : '#a1a1aa';
    const tooltipBg = isDark ? '#0f172a' : '#ffffff';
    const tooltipBorder = isDark ? '#1e293b' : '#e4e4e7';
    const tooltipText = isDark ? '#f8fafc' : '#0f172a';

    // Default stats based on current budget
    const [monthlyContribution, setMonthlyContribution] = useState(balance > 0 ? balance : 500);
    const [annualRate, setAnnualRate] = useState(7); // 7% default return
    const [years, setYears] = useState(10);

    const projectionData = useMemo(() => {
        const data = [];
        let currentTotal = 0;
        let totalContributed = 0;

        for (let year = 0; year <= years; year++) {
            data.push({
                year: `Year ${year}`,
                total: Math.round(currentTotal),
                contributed: Math.round(totalContributed),
                interest: Math.round(currentTotal - totalContributed)
            });

            // Compound for next year (monthly compounding)
            for (let m = 0; m < 12; m++) {
                currentTotal += Number(monthlyContribution);
                currentTotal *= (1 + (annualRate / 100) / 12);
                totalContributed += Number(monthlyContribution);
            }
        }
        return data;
    }, [monthlyContribution, annualRate, years]);

    const finalAmount = projectionData[projectionData.length - 1].total;
    const finalInterest = projectionData[projectionData.length - 1].interest;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header>
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">Future Forecasts</h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Project your wealth accumulation with compound interest</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Controls Area */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-lg space-y-6 shadow-sm">
                        <div>
                            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 uppercase tracking-wider mb-2">
                                Monthly Contribution
                            </label>
                            <div className="flex items-center gap-3">
                                <Coins size={20} className="text-emerald-500" />
                                <span className="text-xl font-semibold text-zinc-900 dark:text-zinc-200">
                                    {formatCurrency(monthlyContribution)}
                                </span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="20000"
                                step="100"
                                value={monthlyContribution}
                                onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                                className="w-full mt-4 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 uppercase tracking-wider mb-2">
                                Annual Return Rate (%)
                            </label>
                            <div className="flex items-center gap-3">
                                <TrendingUp size={20} className="text-blue-500" />
                                <span className="text-xl font-semibold text-zinc-900 dark:text-zinc-200">
                                    {annualRate}%
                                </span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="15"
                                step="0.5"
                                value={annualRate}
                                onChange={(e) => setAnnualRate(Number(e.target.value))}
                                className="w-full mt-4 h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                            />
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                                *Average market return is historically ~7-10%
                            </p>
                        </div>
                    </div>

                    <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 p-4 rounded-lg">
                        <h4 className="text-zinc-900 dark:text-zinc-200 font-medium mb-2">In {years} Years</h4>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-600 dark:text-zinc-400">Total Saved:</span>
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium">{formatCurrency(finalAmount)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-600 dark:text-zinc-400">Interest Earned:</span>
                                <span className="text-blue-600 dark:text-blue-400 font-medium">{formatCurrency(finalInterest)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Chart Area */}
                <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-200 mb-6">Wealth Growth Projection</h3>
                    <div className="h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorInterest" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                                <XAxis
                                    dataKey="year"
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
                                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, color: tooltipText }}
                                    formatter={(value) => [formatCurrency(value), '']}
                                    cursor={{ stroke: axisColor }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="total"
                                    stroke="#10b981"
                                    fillOpacity={1}
                                    fill="url(#colorTotal)"
                                    name="Total Value"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="interest"
                                    stroke="#3b82f6"
                                    strokeDasharray="5 5"
                                    fill="none"
                                    name="Interest Portion"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
