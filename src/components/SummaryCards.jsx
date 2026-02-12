import React, { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import { calculateTotals, formatCurrency } from '../utils/financeUtils';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import './SummaryCards.css';

const SummaryCards = () => {
    const { transactions } = useContext(FinanceContext);
    const { income, expense, balance } = calculateTotals(transactions);

    return (
        <div className="summary-grid">
            <div className="summary-card balance">
                <div className="card-icon">
                    <Wallet size={24} />
                </div>
                <div className="card-content">
                    <h3>Total Balance</h3>
                    <p className="amount">{formatCurrency(balance)}</p>
                </div>
            </div>

            <div className="summary-card income">
                <div className="card-icon">
                    <TrendingUp size={24} />
                </div>
                <div className="card-content">
                    <h3>Income</h3>
                    <p className="amount">{formatCurrency(income)}</p>
                </div>
            </div>

            <div className="summary-card expense">
                <div className="card-icon">
                    <TrendingDown size={24} />
                </div>
                <div className="card-content">
                    <h3>Expenses</h3>
                    <p className="amount">{formatCurrency(expense)}</p>
                </div>
            </div>
        </div>
    );
};

export default SummaryCards;
