import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { Suspense, lazy, useState, useEffect } from 'react';
import { LoadingSpinner } from './components/LoadingSpinner';
import { BudgetProvider, useBudget } from './context/BudgetContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { ScenarioBar } from './components/ScenarioBar';
import { LayoutDashboard, Wallet, PieChart, TrendingUp, Settings as SettingsIcon, ExternalLink, Moon, Sun, Menu, X } from 'lucide-react';

const Dashboard = lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })));
const Transactions = lazy(() => import('./pages/Transactions').then(module => ({ default: module.Transactions })));
const Reports = lazy(() => import('./pages/Reports').then(module => ({ default: module.Reports })));
const Forecasts = lazy(() => import('./pages/Forecasts').then(module => ({ default: module.Forecasts })));
const Settings = lazy(() => import('./pages/Settings').then(module => ({ default: module.Settings })));

import { SEO } from './components/SEO';

function Layout() {
  const { isScenarioMode } = useBudget();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className={`flex h-screen overflow-hidden bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-200 selection:bg-emerald-500/30 ${isScenarioMode ? 'scale-[0.995] opacity-95' : ''} transition-all duration-500`}>
      <SEO />

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-900 z-20 flex items-center justify-between px-4">
        <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-950 rounded flex items-center justify-center font-bold text-xl">F</div>
          FlowState
        </h1>
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-md"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-900 
        flex flex-col flex-shrink-0 transition-transform duration-300 ease-in-out lg:transform-none
        ${isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 lg:flex">
            <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-950 rounded flex items-center justify-center font-bold text-xl">F</div>
            FlowState
          </h1>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all shadow-sm animate-bounce-slow hover:animate-none"
              aria-label="Toggle Theme"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50'}`}
          >
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink
            to="/transactions"
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50'}`}
          >
            <Wallet size={18} /> Transactions
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50'}`}
          >
            <PieChart size={18} /> Reports
          </NavLink>
          <NavLink
            to="/forecasts"
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50'}`}
          >
            <TrendingUp size={18} /> Forecasts
          </NavLink>
        </nav>
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-900 space-y-4">
          <div className="px-3">
            <h3 className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider mb-2 px-1">More Apps</h3>
            <div className="space-y-1">
              <a href="https://taxcalc.quickmoneytool.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 transition-colors">
                <ExternalLink size={16} /> Tax Calculator
              </a>
              <a href="https://drive.quickmoneytool.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 transition-colors">
                <ExternalLink size={16} /> Vehicle Finance
              </a>
              <a href="https://retire.quickmoneytool.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 transition-colors">
                <ExternalLink size={16} /> Retirement Savings
              </a>
              <a href="https://loan.quickmoneytool.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 transition-colors">
                <ExternalLink size={16} /> Loan Calculator
              </a>
              <a href="https://convert.quickmoneytool.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50 transition-colors">
                <ExternalLink size={16} /> Currency Converter
              </a>
            </div>
          </div>
          <NavLink
            to="/settings"
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50'}`}
          >
            <SettingsIcon size={18} /> Settings
          </NavLink>

          <div className="pt-4 flex justify-center">
            <a href="https://thilisadiki.dev/" target="_blank" rel="noopener noreferrer" className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 backdrop-blur-md text-[10px] uppercase tracking-widest font-semibold text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md hover:bg-zinc-200 dark:hover:bg-white/10">
              Handcrafted by Jason
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-8 pt-20 lg:pt-8 overflow-y-auto">
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/forecasts" element={<Forecasts />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Suspense>
      </main>
      <ScenarioBar />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <BudgetProvider>
          <Layout />
        </BudgetProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
