import React, { useState, useContext } from 'react';
import { FinanceContext } from '../../context/FinanceContext';
import { X } from 'lucide-react';

const TransactionForm = ({ onClose }) => {
    const { addTransaction, categories } = useContext(FinanceContext);
    const [type, setType] = useState('expense');
    const [amount, setAmount] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [note, setNote] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const categoryObj = categories.find(c => c.id === categoryId);

        const newTransaction = {
            id: Math.floor(Math.random() * 100000000),
            type,
            amount: +amount,
            category: categoryObj ? categoryObj.name : 'Uncategorized',
            date,
            note
        };

        addTransaction(newTransaction);
        onClose();
    };

    const filteredCategories = categories.filter(c => c.type === type);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="glass-panel w-full max-w-md p-6 relative bg-slate-800">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
                    <X size={24} />
                </button>

                <h2 className="text-xl font-bold mb-6">Add Transaction</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex gap-4 mb-4">
                        <button
                            type="button"
                            className={`flex-1 py-2 rounded-md font-medium transition-colors ${type === 'expense' ? 'bg-red-500 text-white' : 'bg-slate-700 text-slate-300'}`}
                            onClick={() => setType('expense')}
                        >
                            Expense
                        </button>
                        <button
                            type="button"
                            className={`flex-1 py-2 rounded-md font-medium transition-colors ${type === 'income' ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300'}`}
                            onClick={() => setType('income')}
                        >
                            Income
                        </button>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Amount</label>
                        <input
                            type="number"
                            required
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-md p-2 text-white focus:outline-none focus:border-indigo-500"
                            placeholder="0.00"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Category</label>
                        <select
                            required
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-md p-2 text-white focus:outline-none focus:border-indigo-500"
                        >
                            <option value="">Select Category</option>
                            {filteredCategories.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Date</label>
                        <input
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-md p-2 text-white focus:outline-none focus:border-indigo-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Note (Optional)</label>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-md p-2 text-white focus:outline-none focus:border-indigo-500"
                            rows="2"
                        ></textarea>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3 rounded-md mt-4">
                        Add Transaction
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TransactionForm;
