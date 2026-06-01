import React, { useContext, useState } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

export const TransactionList = () => {
  const { transactions, deleteTransaction } = useContext(ExpenseContext);

  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');

  const currentTransactions = transactions || [];

  const uniqueCategories = [...new Set(currentTransactions.map(t => t.category).filter(Boolean))];

  const filteredTransactions = currentTransactions.filter(t => {
    const matchesType = typeFilter === 'all' || t.type === typeFilter;

    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;

    const matchesDate = !dateFilter || t.date === dateFilter;

    return matchesType && matchesCategory && matchesDate;
  });

  return (
    <div style={{ background: '#2d3748', padding: '20px', borderRadius: '12px', color: '#fff' }}>
      <h3 style={{ margin: '0 0 20px 0', color: '#63b3ed', fontSize: '20px' }}>📊 İşlem Geçmişi</h3>

      {/* --- GÖREV DÖKÜMANI ARAMA / FİLTRELEME PANELİ --- */}
      <div style={{ background: '#1a202c', padding: '15px', borderRadius: '8px', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <span style={{ fontSize: '13px', color: '#ecc94b', fontWeight: 'bold' }}>🔍 İşlemleri Filtrele</span>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>

          {/* Tip Filtresi (Gelir / Gider) */}
          <div style={{ flex: '1', minWidth: '110px' }}>
            <label style={{ fontSize: '11px', color: '#a0aec0', display: 'block', marginBottom: '4px' }}>İşlem Tipi</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ width: '100%', padding: '6px', borderRadius: '4px', background: '#2d3748', color: '#fff', border: '1px solid #4a5568', fontSize: '12px' }}
            >
              <option value="all">Tümü</option>
              <option value="income">Sadece Gelir</option>
              <option value="expense">Sadece Gider</option>
            </select>
          </div>

          {/* Kategori Filtresi */}
          <div style={{ flex: '1', minWidth: '110px' }}>
            <label style={{ fontSize: '11px', color: '#a0aec0', display: 'block', marginBottom: '4px' }}>Kategori</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ width: '100%', padding: '6px', borderRadius: '4px', background: '#2d3748', color: '#fff', border: '1px solid #4a5568', fontSize: '12px' }}
            >
              <option value="all">Tüm Kategoriler</option>
              {uniqueCategories.map((cat, index) => (
                <option key={index} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Tarih Filtresi */}
          <div style={{ flex: '1', minWidth: '130px' }}>
            <label style={{ fontSize: '11px', color: '#a0aec0', display: 'block', marginBottom: '4px' }}>Tarih Seçin</label>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              style={{ width: '100%', padding: '5px', borderRadius: '4px', background: '#2d3748', color: '#fff', border: '1px solid #4a5568', fontSize: '12px', boxSizing: 'border-box' }}
            />
          </div>

          {/* Filtreleri Temizleme Butonu */}
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            {(typeFilter !== 'all' || categoryFilter !== 'all' || dateFilter) && (
              <button
                onClick={() => { setTypeFilter('all'); setCategoryFilter('all'); setDateFilter(''); }}
                style={{ padding: '6px 10px', background: '#e53e3e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}
              >
                Temizle
              </button>
            )}
          </div>

        </div>
      </div>

      {/* --- LİSTELEME ALANI --- */}
      {filteredTransactions.length === 0 ? (
        <p style={{ color: '#a0aec0', textAlign: 'center', margin: '20px 0' }}>Aranan kriterlere uygun işlem bulunamadı kanka.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '400px', overflowY: 'auto', paddingRight: '5px' }}>
          {filteredTransactions.map((t) => (
            <div
              key={t.id}
              style={{
                background: '#1a202c',
                padding: '12px 15px',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: '挟tween',
                alignItems: 'center',
                borderLeft: t.type === 'income' ? '4px solid #48bb78' : '4px solid #f56565',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ flex: '1' }}>
                <h4 style={{ margin: '0 0 4px 0', textTransform: 'capitalize', fontSize: '15px', fontWeight: 'bold', color: '#e2e8f0' }}>
                  {t.description || 'Açıklamasız İşlem'}
                </h4>
                <span style={{ fontSize: '11px', color: '#a0aec0' }}>
                  {t.date} • <i style={{ color: '#ecc94b' }}>{t.category || 'Genel'}</i>
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{
                  fontWeight: 'bold',
                  fontSize: '16px',
                  color: t.type === 'income' ? '#48bb78' : '#f56565'
                }}>
                  {t.type === 'income' ? '+' : '-'} {parseFloat(t.amount).toFixed(2)} ₺
                </span>

                <button
                  onClick={() => deleteTransaction(t.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#e53e3e',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '16px',
                    padding: '0 5px'
                  }}
                  title="Sil"
                >
                  X
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;