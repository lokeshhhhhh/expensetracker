export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
};

export const calculateTotals = (transactions) => {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, curr) => acc + Number(curr.amount), 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, curr) => acc + Number(curr.amount), 0);

    return {
        income,
        expense,
        balance: income - expense
    };
};

export const getCategoryTotals = (transactions) => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const totals = {};

    expenses.forEach(t => {
        if (totals[t.category]) {
            totals[t.category] += Number(t.amount);
        } else {
            totals[t.category] = Number(t.amount);
        }
    });

    return totals;
};
