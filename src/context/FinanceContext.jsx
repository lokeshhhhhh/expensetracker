import React, { createContext, useReducer, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// Initial State
const initialState = {
    transactions: [],
    budgets: {}, // { categoryId: amount }
    categories: [
        { id: '1', name: 'Food', type: 'expense', color: '#ef4444', icon: 'Utensils' },
        { id: '2', name: 'Rent', type: 'expense', color: '#3b82f6', icon: 'Home' },
        { id: '3', name: 'Utilities', type: 'expense', color: '#f59e0b', icon: 'Zap' },
        { id: '4', name: 'Entertainment', type: 'expense', color: '#8b5cf6', icon: 'Film' },
        { id: '5', name: 'Travel', type: 'expense', color: '#10b981', icon: 'Plane' },
        { id: '6', name: 'Healthcare', type: 'expense', color: '#ec4899', icon: 'Heart' },
        { id: '7', name: 'Salary', type: 'income', color: '#10b981', icon: 'DollarSign' },
        { id: '8', name: 'Freelance', type: 'income', color: '#6366f1', icon: 'Briefcase' },
    ]
};

// Create Context
export const FinanceContext = createContext(initialState);

// Reducer
const AppReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TRANSACTION':
            return {
                ...state,
                transactions: [action.payload, ...state.transactions],
            };
        case 'DELETE_TRANSACTION':
            return {
                ...state,
                transactions: state.transactions.filter(
                    (transaction) => transaction.id !== action.payload
                ),
            };
        case 'SET_BUDGET':
            return {
                ...state,
                budgets: { ...state.budgets, [action.payload.categoryId]: action.payload.amount }
            };
        case 'LOAD_DATA':
            return action.payload;
        default:
            return state;
    }
};

// Provider Component
export const FinanceProvider = ({ children }) => {
    const [storedData, setStoredData] = useLocalStorage('finance_tracker_data', initialState);
    const [state, dispatch] = useReducer(AppReducer, storedData);

    // Sync state changes to local storage
    useEffect(() => {
        setStoredData(state);
    }, [state, setStoredData]);

    function addTransaction(transaction) {
        dispatch({
            type: 'ADD_TRANSACTION',
            payload: transaction,
        });
    }

    function deleteTransaction(id) {
        dispatch({
            type: 'DELETE_TRANSACTION',
            payload: id,
        });
    }

    function setBudget(categoryId, amount) {
        dispatch({
            type: 'SET_BUDGET',
            payload: { categoryId, amount }
        });
    }

    return (
        <FinanceContext.Provider
            value={{
                transactions: state.transactions,
                categories: state.categories,
                budgets: state.budgets,
                addTransaction,
                deleteTransaction,
                setBudget
            }}
        >
            {children}
        </FinanceContext.Provider>
    );
};
