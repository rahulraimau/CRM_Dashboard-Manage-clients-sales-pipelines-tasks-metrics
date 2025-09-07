import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Deals(){
  const [deals, setDeals] = useState([]);
  useEffect(()=>{ axios.get('/api/deals').then(r=>setDeals(r.data)).catch(()=>{}); },[]);
  return (
    <div>
      <h2>Deals</h2>
      <ul>{deals.map(d => <li key={d._id}><b>{d.title}</b> — ${d.value} — {d.stage}</li>)}</ul>
    </div>
  );
}
