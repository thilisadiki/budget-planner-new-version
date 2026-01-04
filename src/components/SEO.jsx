import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const routeTitles = {
    '/': 'Dashboard',
    '/transactions': 'Transactions',
    '/reports': 'Reports',
    '/forecasts': 'Forecasts',
    '/settings': 'Settings'
};

export function SEO() {
    const location = useLocation();

    useEffect(() => {
        const path = location.pathname;
        const pageTitle = routeTitles[path] || 'Budget Planner';
        document.title = `${pageTitle} | FlowState`;
    }, [location]);

    return null;
}
