import React, { useState, useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

export const TransactionForm = () => {
  const { addTransaction } = useContext(ExpenseContext);

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Fatura');
  const [date, setDate] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setErrorMessage('⚠️ Lütfen bir açıklama giriniz , boş bırakılamaz.');
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      setErrorMessage('⚠️ Tutar sıfırdan büyük ve geçerli bir sayı olmalıdır .');
      return;
    }

    if (!date) {
      setErrorMessage('⚠️ Lütfen işlemin gerçekleştiği tarihi seçiniz .');
      return;
    }

    setErrorMessage('');

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      description: description.trim(),
      amount: parseFloat(amount),
      type,
      category: type === 'income' ? 'Gelir' : category,
      date
    };

    addTransaction(newTransaction);

    setDescription('');
    setAmount('');
    setDate('');
  };

  return (
    <div style={{ background: '#2d3748', padding: '20px', borderRadius: '12px', color: '#fff', textAlign: 'left' }}>
      <h3 style={{ margin: '0 0 20px 0', color: '#63b3ed', fontSize: '20px' }}>Yeni Kayıt Ekle</h3>

      {/* --- EKOSİSTEMDEKİ ANLAMLI HATA MESAJI KUTUSU --- */}
      {errorMessage && (
        <div style={{ background: '#e53e3e', color: '#fff', padding: '10px', borderRadius: '6px', marginBottom: '15px', fontSize: '13px', fontWeight: 'bold' }}>
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#a0aec0' }}>Açıklama</label>
          <input
            type="text"
            placeholder="Örn: Ev Kirası, Market vb."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#1a202c', color: '#fff', border: '1px solid #4a5568', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: '1' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#a0aec0' }}>Tutar (₺)</label>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#1a202c', color: '#fff', border: '1px solid #4a5568', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ flex: '1' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#a0aec0' }}>İşlem Tipi</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#1a202c', color: '#fff', border: '1px solid #4a5568', height: '41px' }}
            >
              <option value="expense">Gider</option>
              <option value="income">Gelir</option>
            </select>
          </div>
        </div>

        {type === 'expense' && (
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#a0aec0' }}>Kategori</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#1a202c', color: '#fff', border: '1px solid #4a5568' }}
            >
              <option value="Fatura">Fatura</option>
              <option value="Market">Market</option>
              <option value="Eğlence">Eğlence</option>
              <option value="Ulaşım">Ulaşım</option>
              <option value="Diğer">Diğer</option>
            </select>
          </div>
        )}

        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#a0aec0' }}>Tarih</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '6px', background: '#1a202c', color: '#fff', border: '1px solid #4a5568', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          style={{ width: '100%', padding: '12px', background: '#3182ce', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', marginTop: '5px', fontSize: '15px' }}
        >
          Deftere Kaydet
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;