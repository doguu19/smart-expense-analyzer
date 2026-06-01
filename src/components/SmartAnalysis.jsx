import React, { useState, useEffect, useContext } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';

export const SmartAnalysis = () => {
  const { transactions } = useContext(ExpenseContext);
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);

  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/TRY')
      .then(response => {
        if (!response.ok) {
          throw new Error('Döviz servisinden yanıt alınamadı kanka.');
        }
        return response.json();
      })
      .then(data => {
        if (data && data.rates) {
          setRates(data.rates);
          setApiError(null);
        } else {
          throw new Error('Geçersiz döviz verisi.');
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Kurlar çekilemedi:', err);
        setApiError('🌐 Canlı döviz kurları şu an yüklenemedi. Lütfen internet bağlantınızı kontrol edin.');
        setLoading(false);
      });
  }, []);

  const currentTransactions = transactions || [];
  const expenses = currentTransactions.filter(t => t && t.type === 'expense');
  const incomes = currentTransactions.filter(t => t && t.type === 'income');

  if (expenses.length === 0) {
    return (
      <div style={{ background: '#2d3748', padding: '20px', borderRadius: '12px', color: '#fff', textAlign: 'center', marginBottom: '25px' }}>
        <p style={{ color: '#a0aec0', margin: 0 }}>📊 Harcama analizi ve akıllı yorumlar için henüz gider kaydı bulunmuyor kanka.</p>
      </div>
    );
  }

  let totalExpenseTRY = 0;
  expenses.forEach(t => {
    const num = parseFloat(t.amount);
    if (!isNaN(num)) { totalExpenseTRY += num; }
  });

  let totalIncomeTRY = 0;
  incomes.forEach(t => {
    const num = parseFloat(t.amount);
    if (!isNaN(num)) { totalIncomeTRY += num; }
  });

  const categoryMap = {};
  expenses.forEach(t => {
    if (t.category) {
      const num = parseFloat(t.amount);
      if (!isNaN(num)) { categoryMap[t.category] = (categoryMap[t.category] || 0) + num; }
    }
  });

  let maxCategory = "";
  let maxCategoryAmount = 0;
  Object.keys(categoryMap).forEach(cat => {
    if (categoryMap[cat] > maxCategoryAmount) {
      maxCategoryAmount = categoryMap[cat];
      maxCategory = cat;
    }
  });

  const daysArray = expenses.map(t => t.date).filter(Boolean);
  const uniqueDays = [...new Set(daysArray)].length;
  const dailyAverage = uniqueDays > 0 ? (totalExpenseTRY / uniqueDays) : totalExpenseTRY;

  const totalUSD = rates && rates.USD ? (totalExpenseTRY * rates.USD).toFixed(2) : '0.00';
  const totalEUR = rates && rates.EUR ? (totalExpenseTRY * rates.EUR).toFixed(2) : '0.00';

  const generateInsights = () => {
    const insights = [];
    if (maxCategory && totalExpenseTRY > 0) {
      const percentage = ((maxCategoryAmount / totalExpenseTRY) * 100).toFixed(0);
      if (percentage >= 40) {
        insights.push(`🚨 "${maxCategory}" harcamaları toplam giderinin %${percentage}'sini oluşturuyor! Bu alanda acilen kısıntıya gitmelisin kanka.`);
      } else {
        insights.push(`💡 Şu an en yoğun harcama yaptığın alan %${percentage} pay ile "${maxCategory}" kategorisi.`);
      }
    }
    if (totalIncomeTRY > 0) {
      const budgetUsagePercentage = (totalExpenseTRY / totalIncomeTRY) * 100;
      if (budgetUsagePercentage >= 80) {
        insights.push(`⚠️ Tehlike: Aylık harcama limitine çok yaklaşıldı! Toplam gelirinin %${budgetUsagePercentage.toFixed(0)}'sini harcamış durumdasın.`);
      } else if (budgetUsagePercentage >= 50) {
        insights.push(`🟡 Dikkat: Aylık bütçenin yarısını tükettin. Harcamalarını kontrol altında tutmanda fayda var.`);
      } else {
        insights.push(`🟢 Güzel: Şu an bütçe kullanımın gayet sağlıklı seviyede.`);
      }
    }
    if (dailyAverage > 500) {
      insights.push(`💸 Günlük ortalama harcamanız (${dailyAverage.toFixed(0)} ₺) standartların üzerinde seyrediyor.`);
    } else {
      insights.push(`🌟 Tebrikler, günlük ortalama harcamanızı ${dailyAverage.toFixed(0)} ₺ seviyesinde tutarak dengeli gidiyorsunuz.`);
    }
    return insights;
  };

  const activeInsights = generateInsights();

  return (
    <div style={{ background: '#2d3748', padding: '20px', borderRadius: '12px', color: '#fff', textAlign: 'left', marginBottom: '25px', width: '100%', boxSizing: 'border-box' }}>
      <h3 style={{ margin: '0 0 15px 0', color: '#ecc94b', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px' }}>
        💡 Gelişmiş Harcama Analiz Raporu
      </h3>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '20px' }}>
        <div style={{ flex: '1', minWidth: '140px', background: '#1a202c', padding: '12px', borderRadius: '8px', borderLeft: '4px solid #f56565' }}>
          <span style={{ fontSize: '12px', color: '#a0aec0' }}>Aylık Toplam Harcama</span>
          <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', fontSize: '18px', color: '#f56565' }}>{totalExpenseTRY.toFixed(2)} ₺</p>
        </div>

        <div style={{ flex: '1', minWidth: '140px', background: '#1a202c', padding: '12px', borderRadius: '8px', borderLeft: '4px solid #38b2ac' }}>
          <span style={{ fontSize: '12px', color: '#a0aec0' }}>Günlük Ortalama</span>
          <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', fontSize: '18px', color: '#38b2ac' }}>{dailyAverage.toFixed(2)} ₺</p>
        </div>

        <div style={{ flex: '1', minWidth: '180px', background: '#1a202c', padding: '12px', borderRadius: '8px', borderLeft: '4px solid #ecc94b' }}>
          <span style={{ fontSize: '12px', color: '#a0aec0' }}>En Çok Harcanan Kategori</span>
          <p style={{ margin: '5px 0 0 0', fontWeight: 'bold', fontSize: '16px', color: '#ecc94b' }}>
            {maxCategory ? `${maxCategory} (${maxCategoryAmount.toFixed(2)} ₺)` : 'Veri yok'}
          </p>
        </div>
      </div>

      <div style={{ background: '#1a202c', padding: '15px', borderRadius: '8px', marginBottom: '15px', border: '1px dashed #ecc94b' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#ecc94b', fontSize: '14px' }}>🤖 Sistem Finansal Yorumları (AI Olmadan - Kural Tabanlı)</h4>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', lineHeight: '1.8', color: '#e2e8f0' }}>
          {activeInsights.map((insight, idx) => (
            <li key={idx} style={{ marginBottom: '5px' }}>{insight}</li>
          ))}
        </ul>
      </div>

      <hr style={{ border: '0', borderTop: '1px solid #4a5568', margin: '15px 0' }} />

      {/* --- ANLAMLI API HATA YÖNETİMİ ALANI --- */}
      {loading ? (
        <p style={{ color: '#a0aec0', fontSize: '14px', margin: 0 }}>Canlı döviz kurları hesaplanıyor kanka...</p>
      ) : apiError ? (
        <div style={{ background: '#742a2a', color: '#fff', padding: '10px', borderRadius: '6px', fontSize: '13px' }}>
          {apiError}
        </div>
      ) : (
        <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
          <p style={{ margin: '0 0 8px 0', color: '#cbd5e0' }}>
            Harcamalarınızın anlık döviz karşılıkları (ExchangeRate API):
          </p>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#cbd5e0' }}>
            <li>Amerika Doları ($): <strong style={{ color: '#63b3ed' }}>$ {totalUSD}</strong></li>
            <li>Euro (€): <strong style={{ color: '#9f7aea' }}>€ {totalEUR}</strong></li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SmartAnalysis;