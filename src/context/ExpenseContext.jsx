import React, { createContext, useState, useEffect } from 'react';

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {

  const [transactions, setTransactions] = useState([
    { id: 1, description: 'Maaş', amount: 10000, type: 'income', category: 'Gelir', date: '2026-06-01' },
    { id: 2, description: 'Ev Kirası', amount: 5000, type: 'expense', category: 'Fatura', date: '2026-06-01' },
    { id: 3, description: 'Market', amount: 2000, type: 'expense', category: 'Market', date: '2026-06-01' }
  ]);


  const [theme, setTheme] = useState('dark');
  const [monthlyLimit, setMonthlyLimit] = useState(10000);
  const [favCategory, setFavCategory] = useState('Fatura');
  const [currentUser, setCurrentUser] = useState({ username: 'Dogukan', role: 'Admin' });


  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };


  const loginUser = (username) => {
    setCurrentUser({ username: username, role: 'Premium User' });
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };


  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };


  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        theme,
        monthlyLimit,
        favCategory,
        currentUser,
        addTransaction,
        deleteTransaction,
        toggleTheme,
        setMonthlyLimit,
        setFavCategory,
        loginUser,
        logoutUser
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};