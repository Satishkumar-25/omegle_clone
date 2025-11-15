if (waiting && waiting.socketId !== socket.id) {
// match only if compatible interests (any overlap), else replace waiting
const common = waiting.tags.filter(t => tags.includes(t));
if (common.length > 0) {
const room = `room-${waiting.socketId}-${socket.id}`;
socket.join(room);
io.to(waiting.socketId).socketsJoin(room);
rooms.set(room, { a: waiting.socketId, b: socket.id });
io.to(room).emit('partner_found', { room });
waiting = null;
console.log('paired', room, 'common interests', common);
return;
}
}


// set as waiting
waiting = { socketId: socket.id, tags };
socket.emit('waiting');
;


socket.on('signal', ({ room, data }) => {
socket.to(room).emit('signal', data);
});


socket.on('leave', ({ room }) => {
socket.leave(room);
socket.to(room).emit('partner_left');
rooms.delete(room);
});


socket.on('report', ({ room, reason, reporterId, reportedId }) => {
const r = { time: Date.now(), room, reason, reporterId, reportedId };
reports.push(r);
console.log('report', r);
// optional auto-ban heuristics could go here
});


socket.on('disconnect', () => {
if (waiting && waiting.socketId === socket.id) waiting = null;
// remove from rooms
for (const [roomId, pair] of rooms.entries()){
if (pair.a === socket.id || pair.b === socket.id) {
socket.to(roomId).emit('partner_left');
rooms.delete(roomId);
}
}
console.log('disconnect', socket.id);
});
;


const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log('Server listening', PORT));
