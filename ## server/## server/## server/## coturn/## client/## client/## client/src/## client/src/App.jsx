import React, { useState } from 'react';
import RandomChat from './RandomChat.jsx';
import AdminPanel from './AdminPanel.jsx';


export default function App(){
const [view, setView] = useState('chat');


return (
<div className="container">
<header>
<h1>Random Video Chat</h1>
<nav>
<button onClick={() => setView('chat')}>Chat</button>
<button onClick={() => setView('admin')}>Admin</button>
</nav>
</header>


<main>
{view === 'chat' ? <RandomChat /> : <AdminPanel />}
</main>
</div>
);
}