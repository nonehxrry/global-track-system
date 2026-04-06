import React from 'react';

export default function Dashboard({ products }) {
  const totalValuation = products.reduce((acc, p) => acc + (p.totalValue || 0), 0);
  const outstandingDebt = products.filter(p => p.paymentStatus === 'Due').reduce((acc, p) => acc + (p.totalValue || 0), 0);
  const lowStockCount = products.filter(p => p.currentStock < 15).length;

  return (
    <div className="dashboard-grid">
      <div className="glass-card">
        <p style={{ color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '10px' }}>Total Assets</p>
        <h2 style={{ fontSize: '32px', margin: 0 }}>₹{totalValuation.toLocaleString()}</h2>
        <div style={{ marginTop: '20px', width: '100%', height: '6px', background: '#f1f5f9', borderRadius: '10px' }}>
          <div style={{ width: '65%', height: '100%', background: 'var(--accent)', borderRadius: '10px' }}></div>
        </div>
      </div>
      
      <div className="glass-card" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', border: 'none' }}>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '10px' }}>Outstanding Debt</p>
        <h2 style={{ fontSize: '32px', margin: 0, color: 'white' }}>₹{outstandingDebt.toLocaleString()}</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', marginTop: '15px' }}>Action required for {products.filter(p => p.paymentStatus === 'Due').length} vendors</p>
      </div>

      <div className="glass-card">
        <p style={{ color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '10px' }}>Stock Alerts</p>
        <h2 style={{ fontSize: '48px', margin: 0, color: lowStockCount > 0 ? '#ef4444' : '#10b981' }}>{lowStockCount}</h2>
        <p style={{ color: '#94a3b8', fontSize: '12px', marginTop: '5px' }}>Items below threshold (15)</p>
      </div>
    </div>
  );
}