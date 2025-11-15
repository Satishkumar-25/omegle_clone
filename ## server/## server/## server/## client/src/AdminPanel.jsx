import React, { useState } from 'react';


export default function AdminPanel(){
const [user, setUser] = useState('');
const [pw, setPw] = useState('');
const [data, setData] = useState(null);


async function loadReports(){
const headers = new Headers();
const basic = btoa('admin:' + pw);
headers.set('Authorization', 'Basic ' + basic);
const res = await fetch(import.meta.env.VITE_SIGNALING_SERVER + '/admin/reports', { headers });
if (res.ok) {
const j = await res.json();
setData(j);
} else alert('Auth failed');
}


async function ban(id){
const basic = btoa('admin:' + pw);
await fetch(import.meta.env.VITE_SIGNALING_SERVER + '/admin/ban', { method:'POST', headers:{'Authorization':'Basic '+basic,'Content-Type':'application/json'}, body: JSON.stringify({ id }) });
loadReports();
}


return (
<div>
<h2>Admin Panel</h2>
<p>Enter admin password (stored on server) to view reports.</p>
<input placeholder="admin password" value={pw} onChange={e=>setPw(e.target.value)} />
<button onClick={loadReports}>Load Reports</button>


{data && (
<div>
<h3>Reports</h3>
<pre>{JSON.stringify(data.reports, null, 2)}</pre>
<h3>Banned</h3>
<pre>{JSON.stringify(data.banned, null, 2)}</pre>
<button onClick={()=>ban(prompt('Enter socket id to ban'))}>Ban socket id</button>
</div>
)}
</div>
);
}