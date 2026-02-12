import React, { useState } from 'react';
import TransactionList from './Transactions/TransactionList';
import TransactionForm from './Transactions/TransactionForm';

const Transactions = () => {
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <div className="h-[calc(100vh-140px)]">
            <TransactionList onAddClick={() => setIsFormOpen(true)} />
            {isFormOpen && <TransactionForm onClose={() => setIsFormOpen(false)} />}
        </div>
    );
};

export default Transactions;
