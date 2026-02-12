import React, { useContext } from 'react';
import SummaryCards from './SummaryCards';
import ExpenseChart from './Charts/ExpenseChart';
import { FinanceContext } from '../context/FinanceContext';
import './Dashboard.css';

const Dashboard = () => {
    const { transactions } = useContext(FinanceContext);

    return (
        <div className="dashboard-container">
            <header className="mb-8">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-slate-400 mt-2">Welcome back to your financial overview</p>
            </header>

            <SummaryCards />

            <div className="dashboard-grid">
                <div className="chart-section">
                    <ExpenseChart />
                </div>

                <div className="recent-transactions glass-panel">
                    <div className="panel-header">
                        <h3>Recent Transactions</h3>
                        <button className="btn-link">View All</button>
                    </div>

                    <div className="transaction-list">
                        {transactions.length > 0 ? (
                            transactions.slice(0, 5).map(t => (
                                <div key={t.id} className="transaction-item">
                                    <div className="t-icon" style={{ backgroundColor: t.type === 'expense' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)', color: t.type === 'expense' ? '#ef4444' : '#10b981' }}>
                                        {t.type === 'expense' ? '↓' : '↑'}
                                    </div>
                                    <div className="t-info">
                                        <p className="t-category">{t.category}</p>
                                        <p className="t-date">{new Date(t.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className={`t-amount ${t.type}`}>
                                        {t.type === 'expense' ? '-' : '+'}{Number(t.amount).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="empty-state">
                                <p>No recent transactions</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
