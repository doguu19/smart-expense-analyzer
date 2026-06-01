import React, { useContext, useState } from 'react';
import { ExpenseContext } from '../context/ExpenseContext';
import { jsPDF } from 'jspdf';

export const BonusControlPanel = () => {
  const {
    transactions,
    monthlyLimit,
    theme,
    favCategory,
    currentUser,
    setMonthlyLimit,
    setFavCategory,
    toggleTheme,
    loginUser,
    logoutUser
  } = useContext(ExpenseContext);

  const [usernameInput, setUsernameInput] = useState('');
  const [notification, setNotification] = useState('');

  const triggerNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const exportToCSV = () => {
    if (transactions.length === 0) {
      triggerNotification('⚠️ Dışarı aktarılacak işlem bulunamadı!');
      return;
    }
    const headers = ['ID', 'Aciklama', 'Tutar(TL)', 'Tip', 'Kategori', 'Tarih\n'];
    const rows = transactions.map(t => `${t.id},${t.description},${t.amount},${t.type},${t.category},${t.date}`);
    const csvContent = 'data:text/csv;charset=utf-8,' + headers.join(',') + rows.join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'smart_expense_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerNotification('📥 CSV (Excel) Raporu başarıyla indirildi!');
  };

  const exportToPDF = () => {
    if (transactions.length === 0) {
      triggerNotification('⚠️ Dışarı aktarılacak işlem bulunamadı!');
      return;
    }
    const doc = new jsPDF();
    doc.setFont("Helvetica", "bold");
    doc.text("SMART EXPENSE ANALYZER REPORT", 14, 20);
    doc.setFont("Helvetica", "normal");
    doc.text(`Kullanici: ${currentUser ? currentUser.username : 'Misafir'}`, 14, 30);
    doc.text(`Tarih: ${new Date().toLocaleDateString()}`, 14, 38);

    let y = 50;
    doc.text("Aciklama - Tutar - Tip - Kategori - Tarih", 14, y);
    doc.text("-----------------------------------------------------------------------", 14, y + 5);
    y += 12;

    transactions.forEach((t) => {
      if (y > 280) { doc.addPage(); y = 20; }
      doc.text(`${t.description} | ${t.amount} TL | ${t.type} | ${t.category} | ${t.date}`, 14, y);
      y += 8;
    });

    doc.save('smart_expense_report.pdf');
    triggerNotification('📥 PDF Raporu başarıyla indirildi!');
  };

  const isDark = theme === 'dark';
  const bg = isDark ? '#2d3748' : '#ffffff';
  const cardBg = isDark ? '#1a202c' : '#edf2f7';
  const text = isDark ? '#ffffff' : '#2d3748';
  const border = isDark ? '#4a5568' : '#cbd5e0';

  return (
    <div style={{ background: bg, padding: '20px', borderRadius: '12px', color: text, marginBottom: '25px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transition: 'all 0.3s' }}>

      {notification && (
        <div style={{ background: '#3182ce', color: '#fff', padding: '12px', borderRadius: '6px', marginBottom: '15px', fontWeight: 'bold', textAlign: 'center', fontSize: '14px', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
          🔔 {notification}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#ecc94b', fontSize: '18px' }}>🛠️ Premium Bonus Kontrol Paneli</h3>

        <button onClick={() => { toggleTheme(); triggerNotification(`Tema ${theme === 'dark' ? 'Aydınlık' : 'Karanlık'} moduna alındı!`); }} style={{ padding: '8px 14px', background: isDark ? '#edf2f7' : '#1a202c', color: isDark ? '#1a202c' : '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>
          {isDark ? '☀️ Aydınlık Tema' : '🌙 Karanlık Tema'}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>

        <div style={{ flex: '1', minWidth: '250px', background: cardBg, padding: '15px', borderRadius: '8px', border: `1px solid ${border}` }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#63b3ed' }}>🔐 Kimlik Doğrulama & Kullanıcı</h4>
          {currentUser ? (
            <div>
              <p style={{ margin: '0 0 10px 0', fontSize: '13px' }}>Aktif Kullanıcı: <strong>{currentUser.username}</strong> ({currentUser.role})</p>
              <button onClick={() => { logoutUser(); triggerNotification('Oturum kapatıldı.'); }} style={{ padding: '6px 12px', background: '#e53e3e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Oturumu Kapat</button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <input type="text" placeholder="Kullanıcı Adı" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} style={{ flex: '1', padding: '6px', borderRadius: '4px', border: `1px solid ${border}`, background: bg, color: text, fontSize: '12px' }} />
              <button onClick={() => { if(usernameInput.trim()) { loginUser(usernameInput.trim()); triggerNotification(`Hoş geldin: ${usernameInput}`); setUsernameInput(''); } }} style={{ padding: '6px 12px', background: '#38b2ac', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>Giriş Yap</button>
            </div>
          )}
        </div>

        <div style={{ flex: '1', minWidth: '250px', background: cardBg, padding: '15px', borderRadius: '8px', border: `1px solid ${border}` }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#ecc94b' }}>⚙️ Finansal Limit & Ayarlar</h4>
          <div style={{ display: 'flex', gap: '15px', marginBottom: '10px' }}>
            <div style={{ flex: '1' }}>
              <label style={{ fontSize: '11px', display: 'block', marginBottom: '4px', color: '#a0aec0' }}>Aylık Limit (₺)</label>
              <input type="number" value={monthlyLimit} onChange={(e) => { setMonthlyLimit(e.target.value); }} style={{ width: '100%', padding: '5px', borderRadius: '4px', border: `1px solid ${border}`, background: bg, color: text, fontSize: '12px' }} />
            </div>
            <div style={{ flex: '1' }}>
              <label style={{ fontSize: '11px', display: 'block', marginBottom: '4px', color: '#a0aec0' }}>Favori Kategori</label>
              <select value={favCategory} onChange={(e) => { setFavCategory(e.target.value); triggerNotification(`Favori kategori "${e.target.value}" yapıldı!`); }} style={{ width: '100%', padding: '5px', borderRadius: '4px', border: `1px solid ${border}`, background: bg, color: text, fontSize: '12px', height: '28px' }}>
                <option value="Fatura">Fatura</option>
                <option value="Market">Market</option>
                <option value="Eğlence">Eğlence</option>
                <option value="Ulaşım">Ulaşım</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ flex: '1', minWidth: '200px', background: cardBg, padding: '15px', borderRadius: '8px', border: `1px solid ${border}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '10px' }}>
          <h4 style={{ margin: '0', fontSize: '14px', color: '#48bb78' }}>📤 Verileri Raporla (Export)</h4>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={exportToPDF} style={{ flex: '1', padding: '8px', background: '#e53e3e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>📄 PDF İndir</button>
            <button onClick={exportToCSV} style={{ flex: '1', padding: '8px', background: '#38a169', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}> Excel (CSV)</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default BonusControlPanel;