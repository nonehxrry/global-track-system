import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LayoutDashboard, Package, TrendingUp, ShieldCheck, Clock, DollarSign } from 'lucide-react';
import Dashboard from './components/Dashboard';
import InventoryTable from './components/InventoryTable';

function App() {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState('inventory'); // NEW: Controls which page is visible
  const [form, setForm] = useState({ productName: '', category: 'Hardware', unitPrice: 0, currentStock: 0, vendorName: '', paymentStatus: 'Due' });

  const fetchData = async () => {
    try {
      const res = await axios.get('https://global-track-system.onrender.com/api/products');
      setProducts(res.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('https://global-track-system.onrender.com/api/products', form);
    fetchData();
    e.target.reset();
  };

  return (
    <div className="main-container">
      <div className="sidebar">
        <h2 style={{ fontSize: '20px', marginBottom: '40px', color: '#818cf8' }}>SGCA Admin</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* NAVIGATION BUTTONS */}
          <button onClick={() => setView('dashboard')} className={`nav-btn ${view === 'dashboard' ? 'active' : ''}`}>
            <LayoutDashboard size={20}/> Dashboard
          </button>
          <button onClick={() => setView('inventory')} className={`nav-btn ${view === 'inventory' ? 'active' : ''}`}>
            <Package size={20}/> Inventory
          </button>
          <button onClick={() => setView('analytics')} className={`nav-btn ${view === 'analytics' ? 'active' : ''}`}>
            <TrendingUp size={20}/> Analytics
          </button>
        </div>
      </div>

      <div className="content-area">
        <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '24px', textTransform: 'capitalize' }}>{view} Center</h1>
            <p style={{ color: '#64748b', margin: 0 }}>Global-Track v2.0</p>
          </div>
          <div className="senior-badge">
             <ShieldCheck color="#16a34a" size={18}/> <span>Senior Grade Access</span>
          </div>
        </header>

        {/* PAGE 1: DASHBOARD VIEW */}
        {view === 'dashboard' && (
          <div className="fade-in">
            <Dashboard products={products} />
            <div className="glass-card">
              <h3>System Overview</h3>
              <p style={{ color: '#64748b' }}>Welcome to the SGCA Management Suite. All modules are currently operational.</p>
              <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
                <div className="mini-stat"><Clock size={16}/> Last sync: Just now</div>
                <div className="mini-stat"><ShieldCheck size={16}/> Database: Secured</div>
              </div>
            </div>
          </div>
        )}

        {/* PAGE 2: INVENTORY VIEW (Your Main Work) */}
        {view === 'inventory' && (
          <div className="fade-in">
            <Dashboard products={products} />
            <div className="glass-card">
              <h3 style={{ marginBottom: '20px' }}>Add New Inventory Item</h3>
              <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                <input placeholder="Product Name" onChange={e => setForm({...form, productName: e.target.value})} required />
                <select onChange={e => setForm({...form, category: e.target.value})}>
                  <option value="Hardware">Hardware</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Office">Office</option>
                </select>
                <input type="number" placeholder="Unit Price (₹)" onChange={e => setForm({...form, unitPrice: e.target.value})} required />
                <input type="number" placeholder="Initial Stock" onChange={e => setForm({...form, currentStock: e.target.value})} required />
                <input placeholder="Vendor Name" onChange={e => setForm({...form, vendorName: e.target.value})} required />
                <select onChange={e => setForm({...form, paymentStatus: e.target.value})}>
                  <option value="Due">Due</option>
                  <option value="Paid">Paid</option>
                  <option value="Partial">Partial</option>
                </select>
                <button type="submit" className="btn-add" style={{ gridColumn: 'span 3' }}>Confirm & Add to Ledger</button>
              </form>
            </div>
            <InventoryTable products={products} refresh={fetchData} />
          </div>
        )}

        {/* PAGE 3: ANALYTICS VIEW */}
        {view === 'analytics' && (
          <div className="fade-in">
            <div className="glass-card">
              <h3>Financial Intelligence</h3>
              <p style={{ color: '#64748b' }}>Real-time breakdown of tax liabilities and vendor debts.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
                 <div className="analytics-box">
                    <DollarSign color="#6366f1"/>
                    <h4>Tax Liability (GST 12%)</h4>
                    <p>Calculated for Electronics Category only.</p>
                 </div>
                 <div className="analytics-box">
                    <TrendingUp color="#10b981"/>
                    <h4>Stock Turnover</h4>
                    <p>Average stock levels are within healthy parameters.</p>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default App;
