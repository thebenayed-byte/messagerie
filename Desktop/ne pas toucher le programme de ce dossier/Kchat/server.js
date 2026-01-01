const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

const users = new Map();

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', socket => {
  console.log('Nouvelle connexion');

  socket.on('setPseudo', pseudo => {
    users.set(socket.id, pseudo);
    io.emit('userCount', users.size);
    io.emit('userList', Array.from(users.values()));
  });

  socket.on('chat', data => {
    socket.broadcast.emit('chat', data);
  });

  socket.on('disconnect', () => {
    users.delete(socket.id);
    io.emit('userCount', users.size);
    io.emit('userList', Array.from(users.values()));
  });
});

server.listen(3000, () => {
  console.log('Serveur en ligne sur http://localhost:3000');
});
