import React, { useState } from 'react';
import axios from 'axios';
import { Package, AlertCircle, Trash2, Lock } from 'lucide-react';

export default function InventoryTable({ products, refresh }) {
  const [filter, setFilter] = useState('');

  const handleAction = async (id, type) => {
    if (type === 'restock') await axios.patch(`http://localhost:5000/api/products/${id}/restock`);
    if (type === 'delete') await axios.delete(`http://localhost:5000/api/products/${id}`);
    refresh();
  };

  return (
    <div className="glass-card" style={{ transition: 'all 0.3s ease' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <h3 style={{ margin: 0 }}>Master Inventory Ledger</h3>
        <input 
          placeholder="🔍 Search product or vendor..." 
          className="search-input"
          style={{ width: '320px', background: '#f8fafc' }} 
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
      
      <table>
        <thead>
          <tr>
            <th>PRODUCT DETAILS</th>
            <th>CATEGORY</th>
            <th>STOCK</th>
            <th>PAYMENT STATUS</th>
            <th>VALUATION</th>
            <th>ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {products.filter(p => p.productName.toLowerCase().includes(filter.toLowerCase())).map(p => (
            <tr key={p._id} className={p.currentStock < 15 ? 'low-stock-row' : ''} style={{ animation: 'fadeIn 0.5s ease' }}>
              <td>
                <div style={{ fontWeight: '700', color: '#1e293b' }}>{p.productName}</div>
                <div style={{ fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {p.paymentStatus === 'Paid' && <Lock size={10} />} Vendor: {p.vendorName}
                </div>
              </td>
              <td><span style={{ fontSize: '13px', color: '#475569' }}>{p.category}</span></td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                  {p.currentStock} 
                  {p.currentStock < 15 && <AlertCircle size={16} color="#f43f5e" />}
                </div>
              </td>
              <td>
                <span className={`status-pill status-${p.paymentStatus.toLowerCase()}`}>
                  {p.paymentStatus}
                </span>
                {p.isLate && <div style={{ fontSize: '10px', color: '#dc2626', fontWeight: '600', marginTop: '4px' }}>+2% LATE FEE</div>}
              </td>
              <td style={{ fontWeight: '700', color: '#1e293b' }}>₹{p.totalValue.toLocaleString()}</td>
              <td>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button className="btn-add" onClick={() => handleAction(p._id, 'restock')} style={{ padding: '6px 14px', fontSize: '12px', boxShadow: 'none' }}>
                    Restock
                  </button>
                  <button 
                    onClick={() => handleAction(p._id, 'delete')} 
                    disabled={p.currentStock === 0}
                    style={{ background: 'none', border: 'none', cursor: p.currentStock === 0 ? 'not-allowed' : 'pointer', color: '#cbd5e1' }}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}