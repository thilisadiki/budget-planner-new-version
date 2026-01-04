import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';

const BudgetContext = createContext();

const DEFAULT_INCOME = [];

const DEFAULT_EXPENSES = [];

export function BudgetProvider({ children }) {
    const [rawIncome, setRawIncome] = useState(() => {
        const saved = localStorage.getItem('budget_income');
        return saved ? JSON.parse(saved) : DEFAULT_INCOME;
    });

    const [rawExpenses, setRawExpenses] = useState(() => {
        const saved = localStorage.getItem('budget_expenses');
        return saved ? JSON.parse(saved) : DEFAULT_EXPENSES;
    });

    // Scenario State
    const [isScenarioMode, setIsScenarioMode] = useState(false);
    const [scenarioModifiers, setScenarioModifiers] = useState({
        incomeMultiplier: 1, // e.g. 1.1 = +10%
        expenseMultiplier: 1, // e.g. 0.9 = -10%
    });

    useEffect(() => {
        localStorage.setItem('budget_income', JSON.stringify(rawIncome));
    }, [rawIncome]);

    useEffect(() => {
        localStorage.setItem('budget_expenses', JSON.stringify(rawExpenses));
    }, [rawExpenses]);

    // Currency State
    const [currency, setCurrency] = useState(() => {
        return localStorage.getItem('budget_currency') || 'ZAR';
    });

    useEffect(() => {
        localStorage.setItem('budget_currency', currency);
    }, [currency]);

    const CURRENCIES = {
        ZAR: { symbol: 'R', label: 'South African Rand', locale: 'en-ZA' },
        USD: { symbol: '$', label: 'US Dollar', locale: 'en-US' },
        EUR: { symbol: '€', label: 'Euro', locale: 'de-DE' },
        GBP: { symbol: '£', label: 'British Pound', locale: 'en-GB' },
    };

    const formatCurrency = (amount) => {
        const curr = CURRENCIES[currency];
        return new Intl.NumberFormat(curr.locale, {
            style: 'currency',
            currency: currency,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    // Actions
    const addIncome = (item) => setRawIncome([...rawIncome, { ...item, id: uuidv4() }]);
    const removeIncome = (id) => setRawIncome(rawIncome.filter((i) => i.id !== id));
    const addExpense = (item) => setRawExpenses([...rawExpenses, { ...item, id: uuidv4() }]);
    const removeExpense = (id) => setRawExpenses(rawExpenses.filter((e) => e.id !== id));
    const editIncome = (id, newData) => setRawIncome(rawIncome.map(item => item.id === id ? { ...item, ...newData } : item));
    const editExpense = (id, newData) => setRawExpenses(rawExpenses.map(item => item.id === id ? { ...item, ...newData } : item));
    const clearIncome = () => setRawIncome([]);
    const clearExpenses = () => setRawExpenses([]);

    const updateScenario = (key, value) => {
        setScenarioModifiers(prev => ({ ...prev, [key]: value }));
    };

    const resetScenario = () => {
        setScenarioModifiers({ incomeMultiplier: 1, expenseMultiplier: 1 });
    };

    // Derived Data (Real vs Scenario)
    const income = useMemo(() => {
        if (!isScenarioMode) return rawIncome;
        return rawIncome.map(item => ({
            ...item,
            amount: Math.round(item.amount * scenarioModifiers.incomeMultiplier)
        }));
    }, [rawIncome, isScenarioMode, scenarioModifiers.incomeMultiplier]);

    const expenses = useMemo(() => {
        if (!isScenarioMode) return rawExpenses;
        return rawExpenses.map(item => ({
            ...item,
            amount: Math.round(item.amount * scenarioModifiers.expenseMultiplier)
        }));
    }, [rawExpenses, isScenarioMode, scenarioModifiers.expenseMultiplier]);

    const totalIncome = income.reduce((sum, item) => sum + Number(item.amount), 0);
    const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
    const balance = totalIncome - totalExpenses;

    return (
        <BudgetContext.Provider
            value={{
                income,
                expenses,
                addIncome,
                removeIncome,
                addExpense,
                removeExpense,
                editIncome,
                editExpense,
                clearIncome,
                clearExpenses,
                totalIncome,
                totalExpenses,
                balance,
                isScenarioMode,
                setIsScenarioMode,
                scenarioModifiers,
                updateScenario,
                resetScenario,
                currency,
                setCurrency,
                formatCurrency,
                CURRENCIES
            }}
        >
            {children}
        </BudgetContext.Provider>
    );
}

export function useBudget() {
    return useContext(BudgetContext);
}
