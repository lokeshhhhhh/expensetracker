import React, { useContext } from 'react';
import { FinanceContext } from '../../context/FinanceContext';
import { getCategoryTotals } from '../../utils/financeUtils';

const BudgetCard = ({ category, budget, onEdit }) => {
    const { transactions } = useContext(FinanceContext);
    const categoryTotals = getCategoryTotals(transactions);
    const spent = categoryTotals[category.name] || 0;
    const percentage = Math.min((spent / budget) * 100, 100);

    // Determine color based on percentage
    let progressColor = 'bg-emerald-500';
    if (percentage > 80) progressColor = 'bg-yellow-500';
    if (percentage >= 100) progressColor = 'bg-red-500';

    return (
        <div className="glass-panel p-4 flex flex-col gap-3">
            <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xl">
                        {/* We could use the icon from the category object here */}
                        <span>{category.name[0]}</span>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white">{category.name}</h4>
                        <p className="text-xs text-slate-400">{percentage.toFixed(0)}% used</p>
                    </div>
                </div>
                <button onClick={onEdit} className="text-xs text-indigo-400 hover:text-indigo-300">Edit</button>
            </div>

            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                <div
                    className={`h-full ${progressColor} transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>

            <div className="flex justify-between text-sm">
                <span className="text-slate-400">{Number(spent).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} spent</span>
                <span className="text-slate-200">{Number(budget).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} limit</span>
            </div>
        </div>
    );
};

export default BudgetCard;
