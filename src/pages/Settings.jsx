import { useState, useRef } from 'react';
import { useBudget } from '../context/BudgetContext';
import { Settings as SettingsIcon, Download, Upload, Trash2, Globe, Save } from 'lucide-react';

export function Settings() {
    const {
        currency, setCurrency, CURRENCIES,
        income, expenses, addIncome, addExpense, clearIncome, clearExpenses
    } = useBudget();

    const fileInputRef = useRef(null);
    const [importStatus, setImportStatus] = useState('');

    const handleExport = () => {
        const data = {
            income,
            expenses,
            currency,
            exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `flowstate_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.income && Array.isArray(data.income)) {
                    clearIncome();
                    data.income.forEach(item => addIncome(item));
                }
                if (data.expenses && Array.isArray(data.expenses)) {
                    clearExpenses();
                    data.expenses.forEach(item => addExpense(item));
                }
                if (data.currency) {
                    setCurrency(data.currency);
                }
                setImportStatus('Data imported successfully!');
                setTimeout(() => setImportStatus(''), 3000);
            } catch (error) {
                setImportStatus('Error: Invalid file format.');
                console.error('Import failed:', error);
            }
        };
        reader.readAsText(file);
    };

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset all application data? This cannot be undone.")) {
            clearIncome();
            clearExpenses();
            setCurrency('ZAR');
            alert('Application reset.');
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto">
            <header className="border-b border-zinc-200 dark:border-zinc-800 pb-6">
                <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight flex items-center gap-3">
                    <SettingsIcon size={28} className="text-zinc-400 dark:text-zinc-500" />
                    Settings
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Configure application preferences and manage data</p>
            </header>

            {/* Currency Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                <div className="md:col-span-1">
                    <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-200">Currency</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Select your preferred currency for display.</p>
                </div>
                <div className="md:col-span-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-full border border-zinc-200 dark:border-zinc-800">
                            <Globe size={20} className="text-emerald-500" />
                        </div>
                        <div className="flex-1">
                            <select
                                value={currency}
                                onChange={(e) => setCurrency(e.target.value)}
                                aria-label="Select Currency"
                                className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-md px-4 py-2.5 text-zinc-900 dark:text-zinc-200 focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                            >
                                {Object.entries(CURRENCIES).map(([code, details]) => (
                                    <option key={code} value={code}>
                                        {code} - {details.label} ({details.symbol})
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </section>

            <div className="border-t border-zinc-200 dark:border-zinc-800" />

            {/* Data Management Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                <div className="md:col-span-1">
                    <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-200">Data Management</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-1">Export your data for backup or move it to another device.</p>
                </div>
                <div className="md:col-span-2 space-y-4">

                    {/* Export */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-full border border-zinc-200 dark:border-zinc-800">
                                <Download size={20} className="text-blue-500" />
                            </div>
                            <div>
                                <h4 className="text-zinc-900 dark:text-zinc-200 font-medium">Export Data</h4>
                                <p className="text-zinc-600 dark:text-zinc-400 text-xs">Download a JSON backup of your current budget.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleExport}
                            className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-200 text-sm font-medium rounded-md transition-colors w-full sm:w-auto text-center"
                        >
                            Download Backup
                        </button>
                    </div>

                    {/* Import */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-full border border-zinc-200 dark:border-zinc-800">
                                <Upload size={20} className="text-purple-500" />
                            </div>
                            <div>
                                <h4 className="text-zinc-900 dark:text-zinc-200 font-medium">Import Data</h4>
                                <p className="text-zinc-600 dark:text-zinc-400 text-xs">Restore your budget from a backup file.</p>
                                {importStatus && <span className="text-xs text-emerald-500 dark:text-emerald-400 block mt-1">{importStatus}</span>}
                            </div>
                        </div>
                        <button
                            onClick={() => fileInputRef.current.click()}
                            className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-200 text-sm font-medium rounded-md transition-colors w-full sm:w-auto text-center"
                        >
                            Upload File
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImport}
                            accept=".json"
                            className="hidden"
                        />
                    </div>

                    {/* Reset */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-l-2 border-l-rose-500 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-full border border-zinc-200 dark:border-zinc-800">
                                <Trash2 size={20} className="text-rose-500" />
                            </div>
                            <div>
                                <h4 className="text-zinc-900 dark:text-zinc-200 font-medium">Reset Application</h4>
                                <p className="text-zinc-600 dark:text-zinc-400 text-xs">Permanently delete all data and reset details.</p>
                            </div>
                        </div>
                        <button
                            onClick={handleReset}
                            className="px-4 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-rose-600 dark:text-rose-500 hover:text-rose-500 dark:hover:text-rose-400 text-sm font-medium rounded-md transition-colors border border-transparent hover:border-rose-200 dark:hover:border-rose-900 w-full sm:w-auto text-center"
                        >
                            Reset Data
                        </button>
                    </div>

                </div>
            </section>
        </div>
    );
}
