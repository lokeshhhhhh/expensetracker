import React, { useContext } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { FinanceContext } from '../../context/FinanceContext';
import { getCategoryTotals } from '../../utils/financeUtils';

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = () => {
    const { transactions, categories } = useContext(FinanceContext);
    const categoryTotals = getCategoryTotals(transactions);

    // Prepare data directly
    const labels = Object.keys(categoryTotals);
    const dataValues = Object.values(categoryTotals);

    // Map category names to colors
    const backgroundColors = labels.map(label => {
        const category = categories.find(c => c.name === label);
        return category ? category.color : '#cbd5e1';
    });

    const data = {
        labels: labels,
        datasets: [
            {
                data: dataValues,
                backgroundColor: backgroundColors,
                borderColor: 'transparent',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    color: '#94a3b8',
                    usePointStyle: true,
                }
            }
        },
        cutout: '70%',
    };

    return (
        <div className="glass-panel p-6 h-full flex flex-col items-center justify-center">
            <h3 className="text-lg font-semibold text-slate-200 mb-4 w-full text-left">Expense Breakdown</h3>
            {dataValues.length > 0 ? (
                <div style={{ width: '100%', height: '300px', display: 'flex', justifyContent: 'center' }}>
                    <Doughnut data={data} options={options} />
                </div>
            ) : (
                <p className="text-slate-500">No expenses to display</p>
            )}
        </div>
    );
};

export default ExpenseChart;
