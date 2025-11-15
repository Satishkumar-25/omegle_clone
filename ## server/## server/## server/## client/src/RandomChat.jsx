import React, { useEffect, useRef, useState } from 'react';
function report(reason){
if (!roomRef.current) return;
// reporterId/reportedId are socket ids but client only knows room; server can infer
socketRef.current.emit('report', { room: roomRef.current, reason });
alert('Report submitted');
}


return (
<div className="chat-root">
<div className="videos">
<video ref={localV} autoPlay muted playsInline className="local" />
<video ref={remoteV} autoPlay playsInline className="remote" />
</div>


<div className="controls">
<input placeholder="Interests (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
<button onClick={findPartner}>Find Partner</button>
<button onClick={leave}>Leave</button>
<button onClick={()=>report('abuse')}>Report</button>
<div className="status">Status: <b>{status}</b></div>
</div>


<div className="chat">
<div className="messages">{chat.map((m,i)=>(<div key={i}><b>{m.from}:</b> {m.text}</div>))}</div>
<input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Type..." />
<button onClick={sendMessage}>Send</button>
</div>
</div>
);
