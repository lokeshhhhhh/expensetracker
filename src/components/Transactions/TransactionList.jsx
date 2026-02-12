import React, { useContext, useState } from 'react';
import { FinanceContext } from '../../context/FinanceContext';
import { Search, Plus, Trash2 } from 'lucide-react';

const TransactionList = ({ onAddClick }) => {
    const { transactions, deleteTransaction } = useContext(FinanceContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');

    const filteredTransactions = transactions.filter(t => {
        const matchesSearch = t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (t.note && t.note.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesType = filterType === 'all' ? true : t.type === filterType;
        return matchesSearch && matchesType;
    });

    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Transactions</h1>
                <button onClick={onAddClick} className="btn-primary flex items-center gap-2 px-4 py-2 rounded-lg">
                    <Plus size={20} /> Add New
                </button>
            </div>

            <div className="glass-panel p-4 mb-6 flex gap-4 flex-wrap">
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-indigo-500"
                    />
                </div>
                <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
                >
                    <option value="all">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
            </div>

            <div className="glass-panel flex-1 overflow-hidden flex flex-col">
                <div className="overflow-y-auto pr-2 custom-scrollbar flex-1">
                    {filteredTransactions.length > 0 ? (
                        <div className="space-y-3">
                            {filteredTransactions.map(t => (
                                <div key={t.id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors border border-slate-700/50">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'expense' ? 'bg-red-500/20 text-red-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
                                            {t.type === 'expense' ? '↓' : '↑'}
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">{t.category}</p>
                                            <p className="text-xs text-slate-400">{new Date(t.date).toLocaleDateString()} {t.note && `• ${t.note}`}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={`font-semibold ${t.type === 'expense' ? 'text-slate-200' : 'text-emerald-400'}`}>
                                            {t.type === 'expense' ? '-' : '+'}{Number(t.amount).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
                                        </span>
                                        <button
                                            onClick={() => deleteTransaction(t.id)}
                                            className="text-slate-500 hover:text-red-400 transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-500">
                            <p>No transactions found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TransactionList;
