import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function Tasks(){
  const [tasks, setTasks] = useState([]);
  useEffect(()=>{ axios.get('/api/tasks').then(r=>setTasks(r.data)).catch(()=>{}); },[]);
  return (
    <div>
      <h2>Tasks</h2>
      <ul>{tasks.map(t => <li key={t._id}><b>{t.title}</b> — {t.assignedTo} — {t.status}</li>)}</ul>
    </div>
  );
}
