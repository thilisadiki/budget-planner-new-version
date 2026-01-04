import { useBudget } from '../context/BudgetContext';
import { RotateCcw, TrendingUp, TrendingDown, Wand2 } from 'lucide-react';

export function ScenarioBar() {
    const { isScenarioMode, setIsScenarioMode, scenarioModifiers, updateScenario, resetScenario } = useBudget();

    return (
        <div className={`
      fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl 
      bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 
      rounded-lg p-4 shadow-xl transition-all duration-500 z-50
      ${isScenarioMode ? 'ring-1 ring-emerald-500 shadow-lg shadow-emerald-500/10' : 'translate-y-[calc(100%-3rem)] hover:translate-y-0 opacity-80 hover:opacity-100'}
    `}>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-md transition-colors ${isScenarioMode ? 'bg-emerald-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400'}`}>
                        <Wand2 size={20} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Scenario Playground</h3>
                        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                            <p className="text-xs font-medium">Simulate changes to your finances</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setIsScenarioMode(!isScenarioMode)}
                        aria-label="Toggle Scenario Mode"
                        className={`
                    relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-zinc-900
                    ${isScenarioMode ? 'bg-emerald-600' : 'bg-zinc-200 dark:bg-zinc-700'}
                `}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isScenarioMode ? 'translate-x-6' : 'translate-x-1'}`}
                        />
                    </button>
                </div>
            </div>

            <div className={`space-y-6 transition-all duration-300 ${isScenarioMode ? 'opacity-100 max-h-96' : 'opacity-20 pointer-events-none blur-sm max-h-96 '}`}>
                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-2 text-emerald-500 dark:text-emerald-400"><TrendingUp size={14} /> Income Adjustment</span>
                        <span className="font-mono text-zinc-700 dark:text-zinc-300">{Math.round((scenarioModifiers.incomeMultiplier - 1) * 100)}%</span>
                    </div>
                    <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.05"
                        aria-label="Income Adjustment Multiplier"
                        value={scenarioModifiers.incomeMultiplier}
                        onChange={(e) => updateScenario('incomeMultiplier', parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-2 text-rose-500 dark:text-rose-400"><TrendingDown size={14} /> Expense Adjustment</span>
                        <span className="font-mono text-zinc-700 dark:text-zinc-300">{Math.round((scenarioModifiers.expenseMultiplier - 1) * 100)}%</span>
                    </div>
                    <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.05"
                        aria-label="Expense Adjustment Multiplier"
                        value={scenarioModifiers.expenseMultiplier}
                        onChange={(e) => updateScenario('expenseMultiplier', parseFloat(e.target.value))}
                        className="w-full accent-rose-500 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer"
                    />
                </div>

                <div className="flex justify-end pt-2">
                    <button
                        onClick={resetScenario}
                        className="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1 transition-colors"
                        disabled={!isScenarioMode}
                    >
                        <RotateCcw size={12} /> Reset Values
                    </button>
                </div>
            </div>
        </div>
    );
}
