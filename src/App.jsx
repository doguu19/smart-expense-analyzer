import React, { useContext } from 'react';
import { ExpenseProvider, ExpenseContext } from './context/ExpenseContext';
import { BonusControlPanel } from './components/BonusControlPanel';
import { BudgetSummary } from './components/BudgetSummary';
import { SmartAnalysis } from './components/SmartAnalysis';
import { ExpenseChart } from './components/ExpenseChart';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';


function AppContent() {
  const { theme } = useContext(ExpenseContext);
  const isDark = theme === 'dark';

  return (
    <div style={{
      padding: '30px',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '1000px',
      margin: '0 auto',
      background: isDark ? '#1a202c' : '#f7fafc',
      minHeight: '100vh',
      color: isDark ? '#fff' : '#2d3748',
      transition: 'all 0.3s'
    }}>

      <div style={{ textAlign: 'center', marginBottom: '25px' }}>
        <h1 style={{ color: '#63b3ed', fontSize: '32px', marginBottom: '5px' }}>SMART EXPENSE ANALYZER</h1>
        <p style={{ color: '#a0aec0', fontSize: '15px' }}>Gelişmiş Finans Takip ve Analiz Sistemi (Premium Pack)</p>
      </div>

      {/* 2. BONUS KONTROL PANELİ BURAYA OTURDU  */}
      <div style={{ marginBottom: '25px' }}>
        <BonusControlPanel />
      </div>

      {/* Üst Özet Paneli */}
      <BudgetSummary />

      <div style={{ marginTop: '25px' }}>
        {/* Akıllı Analiz Kutuları */}
        <SmartAnalysis />
      </div>

      <div style={{ marginTop: '25px' }}>
        {/* Grafikler */}
        <ExpenseChart />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', alignItems: 'flex-start', marginTop: '25px' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <TransactionForm />
        </div>
        <div style={{ flex: '1', minWidth: '350px' }}>
          <TransactionList />
        </div>
      </div>

    </div>
  );
}

function App() {
  return (
    <ExpenseProvider>
      <AppContent />
    </ExpenseProvider>
  );
}

export default App;