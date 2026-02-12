import React, { useState, useContext } from 'react';
import { FinanceContext } from '../../context/FinanceContext';
import { X } from 'lucide-react';

const SetBudgetModal = ({ category, currentBudget, onClose }) => {
    const { setBudget } = useContext(FinanceContext);
    const [amount, setAmount] = useState(currentBudget || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        setBudget(category.id, Number(amount));
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="glass-panel w-full max-w-sm p-6 relative bg-slate-800">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
                    <X size={24} />
                </button>

                <h2 className="text-xl font-bold mb-6">Set Budget for {category.name}</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-400 mb-1">Monthly Limit</label>
                        <input
                            type="number"
                            required
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-md p-2 text-white focus:outline-none focus:border-indigo-500"
                            placeholder="0.00"
                            autoFocus
                        />
                    </div>

                    <button type="submit" className="w-full btn-primary py-2 rounded-md">
                        Save Budget
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SetBudgetModal;
