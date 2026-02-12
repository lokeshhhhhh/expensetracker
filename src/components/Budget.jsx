import React, { useContext, useState } from 'react';
import { FinanceContext } from '../context/FinanceContext';
import BudgetCard from './Budget/BudgetCard';
import SetBudgetModal from './Budget/SetBudgetModal';
import TrendChart from './Charts/TrendChart';

const Budget = () => {
    const { categories, budgets } = useContext(FinanceContext);
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Only expense categories need budgets
    const expenseCategories = categories.filter(c => c.type === 'expense');

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Monthly Budgets</h1>
                <p className="text-slate-400">Track your spending limits per category</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {expenseCategories.map(category => (
                    <BudgetCard
                        key={category.id}
                        category={category}
                        budget={budgets[category.id] || 0}
                        onEdit={() => setSelectedCategory(category)}
                    />
                ))}
            </div>

            <TrendChart />

            {selectedCategory && (
                <SetBudgetModal
                    category={selectedCategory}
                    currentBudget={budgets[selectedCategory.id] || 0}
                    onClose={() => setSelectedCategory(null)}
                />
            )}
        </div>
    );
};

export default Budget;
