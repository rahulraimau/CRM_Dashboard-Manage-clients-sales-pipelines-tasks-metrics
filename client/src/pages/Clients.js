import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Clients(){
  const [clients, setClients] = useState([]);
  useEffect(()=>{ axios.get('/api/clients').then(r=>setClients(r.data)).catch(()=>{}); },[]);
  return (
    <div>
      <h2>Clients</h2>
      <ul>{clients.map(c => <li key={c._id}><b>{c.name}</b> — {c.email} — {c.stage}</li>)}</ul>
    </div>
  );
}
