import React, { useContext } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { FinanceContext } from '../../context/FinanceContext';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const TrendChart = () => {
    const { transactions } = useContext(FinanceContext);

    // Group transactions by date (last 7 days or so) behavior
    // For simplicity, let's just group by date for all transactions, sorted
    const grouped = {};

    // Sort transactions by date
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

    sorted.forEach(t => {
        if (t.type === 'expense') {
            if (grouped[t.date]) {
                grouped[t.date] += t.amount;
            } else {
                grouped[t.date] = t.amount;
            }
        }
    });

    const labels = Object.keys(grouped);
    const dataValues = Object.values(grouped);

    const data = {
        labels,
        datasets: [
            {
                label: 'Daily Spending',
                data: dataValues,
                fill: true,
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: '#6366f1',
                tension: 0.4,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: false,
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                    drawBorder: false,
                },
                ticks: {
                    color: '#94a3b8'
                }
            },
            y: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)',
                    drawBorder: false,
                },
                ticks: {
                    color: '#94a3b8'
                }
            }
        }
    };

    return (
        <div className="glass-panel p-6 mt-6">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">Spending Trend</h3>
            <div className="h-64">
                <Line data={data} options={options} />
            </div>
        </div>
    );
};

export default TrendChart;
