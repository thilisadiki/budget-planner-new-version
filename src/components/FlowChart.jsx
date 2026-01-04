import { useMemo } from 'react';
import { Sankey, Tooltip, ResponsiveContainer } from 'recharts';
import { useBudget } from '../context/BudgetContext';
import { useTheme } from '../context/ThemeContext';

// Custom Node to render colorful rectangles
const CustomNode = ({ x, y, width, height, index, payload, incomeCount, isDark }) => {
    const isIncome = index < incomeCount;
    const isBudget = index === incomeCount;
    const isExpense = index > incomeCount;

    return (
        <g>
            <rect
                x={x}
                y={y}
                width={width}
                height={height}
                fill={payload.color || "#8884d8"}
                fillOpacity="0.9"
                rx={2}
                className="transition-all hover:fill-opacity-100 cursor-pointer"
            />
            {/* Inner Text (for large nodes) */}
            <text
                x={x + width / 2}
                y={y + height / 2}
                textAnchor="middle"
                dy={4}
                fontSize="12"
                fill="#ffffff"
                className="pointer-events-none font-medium text-xs drop-shadow-md"
                style={{
                    textShadow: isDark ? '0 1px 2px rgba(0,0,0,0.8)' : '0 1px 2px rgba(0,0,0,0.4)'
                }}
            >
                {height > 20 ? payload.name : ''}
            </text>

            {/* Outer Label */}
            {!isBudget && height <= 20 && (
                <text
                    x={isIncome ? x - 8 : x + width + 8}
                    y={y + height / 2}
                    textAnchor={isIncome ? "end" : "start"}
                    dy={4}
                    fontSize="11"
                    fill={isDark ? "#a1a1aa" : "#52525b"}
                    className="font-medium tracking-tight"
                >
                    {payload.name}
                </text>
            )}
        </g>
    );
};

// Custom Link using SVG gradients
const CustomLink = (props) => {
    const { sourceX, sourceY, targetX, targetY, sourceControlX, targetControlX, linkWidth, payload, isDark } = props;

    return (
        <path
            d={`
                M${sourceX},${sourceY + linkWidth / 2}
                C${sourceControlX},${sourceY + linkWidth / 2}
                ${targetControlX},${targetY + linkWidth / 2}
                ${targetX},${targetY + linkWidth / 2}
                L${targetX},${targetY - linkWidth / 2}
                C${targetControlX},${targetY - linkWidth / 2}
                ${sourceControlX},${sourceY - linkWidth / 2}
                ${sourceX},${sourceY - linkWidth / 2}
                Z
            `}
            fill={payload.source.color || "#888"}
            fillOpacity={isDark ? 0.2 : 0.4}
            stroke="none"
            className="hover:fill-opacity-50 transition-all duration-300"
            style={{ mixBlendMode: isDark ? 'screen' : 'multiply' }}
        />
    );
};

export function FlowChart() {
    const { income, expenses, balance } = useBudget();
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const tooltipBg = isDark ? '#0f172a' : '#ffffff';
    const tooltipBorder = isDark ? '#1e293b' : '#e4e4e7';
    const tooltipText = isDark ? '#f8fafc' : '#0f172a';

    const data = useMemo(() => {
        const nodes = [];
        const links = [];

        // Income Nodes
        income.forEach((item, idx) => {
            nodes.push({ name: item.name, color: item.color || '#059669' });
        });

        // Center Node
        const budgetNodeIndex = nodes.length;
        nodes.push({ name: 'Total Budget', color: '#4f46e5' });

        // Expense Nodes
        const expenseStartIndex = nodes.length;
        expenses.forEach((item) => {
            nodes.push({ name: item.name, color: item.color || '#e11d48' });
        });

        // Savings Node
        let savingsNodeIndex = -1;
        if (balance > 0) {
            savingsNodeIndex = nodes.length;
            nodes.push({ name: 'Savings', color: '#2563eb' });
        }

        // Links: Income -> Budget
        income.forEach((item, idx) => {
            links.push({
                source: idx,
                target: budgetNodeIndex,
                value: Number(item.amount)
            });
        });

        // Links: Budget -> Expenses
        expenses.forEach((item, idx) => {
            links.push({
                source: budgetNodeIndex,
                target: expenseStartIndex + idx,
                value: Number(item.amount)
            });
        });

        // Link: Budget -> Savings
        if (balance > 0) {
            links.push({
                source: budgetNodeIndex,
                target: savingsNodeIndex,
                value: Number(balance)
            });
        }

        return { nodes, links };
    }, [income, expenses, balance]);

    if (data.nodes.length === 0 || data.links.length === 0) {
        return <div className="text-center text-zinc-600 dark:text-zinc-400 py-20 font-medium">Add income and expenses to visualize flows</div>;
    }

    return (
        <div className="h-[400px] flex flex-col w-full">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800/50">
                <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">Cash Flow Visualization</h2>
            </div>
            <div className="flex-1 w-full min-h-0 py-4">
                <ResponsiveContainer width="100%" height="100%">
                    <Sankey
                        data={data}
                        node={<CustomNode incomeCount={income.length} isDark={isDark} />}
                        link={<CustomLink isDark={isDark} />}
                        nodePadding={14}
                        margin={{ left: 120, right: 120, top: 20, bottom: 20 }}
                    >
                        <Tooltip
                            contentStyle={{ backgroundColor: tooltipBg, borderColor: tooltipBorder, color: tooltipText }}
                            itemStyle={{ color: tooltipText }}
                        />
                    </Sankey>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
