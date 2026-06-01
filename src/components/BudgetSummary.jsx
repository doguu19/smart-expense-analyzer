import React, { useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

export const BudgetSummary = () => {
  const { transactions, theme } = useContext(ExpenseContext);

  const isDark = theme === 'dark';
  const cardBg = isDark ? '#2d3748' : '#ffffff';
  const textColor = isDark ? '#ffffff' : '#2d3748';
  const shadow = isDark ? 'none' : '0 4px 6px rgba(0,0,0,0.05)';

  const currentTransactions = transactions || [];

  const totalIncome = currentTransactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + parseFloat(t.amount || 0), 0);

  const totalExpense = currentTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + parseFloat(t.amount || 0), 0);

  const balance = totalIncome - totalExpense;

  return (
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '25px' }}>
      <div style={{ flex: '1', minWidth: '200px', background: cardBg, color: textColor, padding: '20px', borderRadius: '12px', textAlign: 'center', boxShadow: shadow, border: isDark ? 'none' : '1px solid #e2e8f0', transition: 'all 0.3s' }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', textTransform: 'uppercase', color: '#a0aec0' }}>TOPLAM GELİR</h4>
        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#48bb78' }}>+{totalIncome.toFixed(2)} ₺</p>
      </div>

      <div style={{ flex: '1', minWidth: '200px', background: cardBg, color: textColor, padding: '20px', borderRadius: '12px', textAlign: 'center', boxShadow: shadow, border: isDark ? 'none' : '1px solid #e2e8f0', transition: 'all 0.3s' }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', textTransform: 'uppercase', color: '#a0aec0' }}>TOPLAM GİDER</h4>
        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#f56565' }}>-{totalExpense.toFixed(2)} ₺</p>
      </div>

      <div style={{ flex: '1', minWidth: '200px', background: cardBg, color: textColor, padding: '20px', borderRadius: '12px', textAlign: 'center', boxShadow: shadow, border: isDark ? 'none' : '1px solid #e2e8f0', transition: 'all 0.3s' }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', textTransform: 'uppercase', color: '#a0aec0' }}>NET BAKİYE</h4>
        <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: balance >= 0 ? '#3182ce' : '#f56565' }}>{balance.toFixed(2)} ₺</p>
      </div>
    </div>
  );
};

export default BudgetSummary;