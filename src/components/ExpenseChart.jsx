import React, { useContext } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { ExpenseContext } from '../context/ExpenseContext';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export const ExpenseChart = () => {
  const { transactions } = useContext(ExpenseContext);

  const expenses = transactions ? transactions.filter(t => t.type === 'expense') : [];

  if (expenses.length === 0) return null;

  const categoryMap = expenses.reduce((acc, t) => {
    if (t.category && t.amount) {
      acc[t.category] = (acc[t.category] || 0) + parseFloat(t.amount);
    }
    return acc;
  }, {});

  const categories = Object.keys(categoryMap);
  const amounts = Object.values(categoryMap);

  const colors = [
    '#3182ce', // Mavi
    '#38b2ac', // Teal
    '#ecc94b', // Sarı
    '#f56565', // Kırmızı
    '#9f7aea', // Mor
    '#ed64a6', // Pembe
  ];

  const pieData = {
    labels: categories,
    datasets: [
      {
        label: 'Toplam Harcama',
        data: amounts,
        backgroundColor: colors.slice(0, categories.length),
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: categories,
    datasets: [
      {
        label: 'Kategori Başına Harcama miktar (₺)',
        data: amounts,
        backgroundColor: colors.slice(0, categories.length).map(color => color + 'BB'),
        borderColor: colors.slice(0, categories.length),
        borderWidth: 2,
      },
    ],
  };

  const barOptions = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        ticks: { color: '#a0aec0' },
        grid: { color: '#4a5568' },
      },
      y: {
        ticks: { color: '#a0aec0' },
        grid: { color: '#4a5568' },
      },
    },
  };

  return (
    <div style={{ background: '#2d3748', padding: '20px', borderRadius: '12px', color: '#fff', textAlign: 'center', marginBottom: '25px' }}>
      <h3 style={{ marginBottom: '20px', color: '#63b3ed' }}>📊 Grafiksel Harcama Analizleri</h3>

      {/* İki grafiği yan yana dizen sihirli esnek div kutusu */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center' }}>

        {/* Sol Taraf: Pasta Grafiği (Pie Chart) */}
        <div style={{ flex: '1', minWidth: '280px', height: '280px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: '#a0aec0', marginBottom: '10px' }}>Kategori Bazlı Yüzdesel Dağılım (Pie)</span>
          <div style={{ width: '100%', height: '100%', maxWidth: '240px' }}>
            <Pie data={pieData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Sağ Taraf: Sütun Grafiği (Bar Chart) */}
        <div style={{ flex: '1', minWidth: '280px', height: '280px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: '#a0aec0', marginBottom: '10px' }}>Kategori Bazlı Tutar Karşılaştırması (Bar)</span>
          <div style={{ width: '100%', height: '100%' }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ExpenseChart;