import React, {useEffect, useState} from 'react';
import axios from 'axios';
import Clients from './pages/Clients';
import Deals from './pages/Deals';
import Tasks from './pages/Tasks';

function App(){
  const [page, setPage] = useState('dashboard');
  return (
    <div style={{fontFamily:'Arial, sans-serif', padding:20}}>
      <h1>CRM Dashboard (Sample)</h1>
      <nav style={{marginBottom:20}}>
        <button onClick={()=>setPage('dashboard')}>Dashboard</button>{' '}
        <button onClick={()=>setPage('clients')}>Clients</button>{' '}
        <button onClick={()=>setPage('deals')}>Deals</button>{' '}
        <button onClick={()=>setPage('tasks')}>Tasks</button>
      </nav>
      {page === 'dashboard' && <Dashboard />}
      {page === 'clients' && <Clients />}
      {page === 'deals' && <Deals />}
      {page === 'tasks' && <Tasks />}
    </div>
  );
}

function Dashboard(){
  const [clients, setClients] = useState([]);
  const [deals, setDeals] = useState([]);
  useEffect(()=>{
    axios.get('/api/clients').then(r=>setClients(r.data)).catch(()=>{});
    axios.get('/api/deals').then(r=>setDeals(r.data)).catch(()=>{});
  },[]);
  const totalValue = deals.reduce((s,d)=>s + (d.value||0), 0);
  return (
    <div>
      <h2>Summary</h2>
      <p>Total clients: {clients.length}</p>
      <p>Total pipeline value: ${totalValue.toLocaleString()}</p>
      <p>Quick charts coming soon (D3.js placeholder)</p>
    </div>
  );
}

export default App;
