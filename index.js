//server


const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);


app.use('/',express.static(__dirname + '/public'));

io.on('connection', (socket) => {
  console.log('a user connected', socket.id);
    socket.on('disconnect', () => {
    console.log('user disconnected');
  });

// socket.on('from_client',()=>{
//     console.log('Received an event from client');
  
//   } )

//  setInterval(() => {
//     socket.emit('chat_message', );
//   }, 3000);
// });


socket.on('new_msg',(data)=>{
//    io.emit('msg_rcvd',data); // to send to all connected clients

//    socket.emit('msg_rcvd',data); // to send to the client who sent the message

   socket.broadcast.emit('msg_rcvd',data); // to send to all connected clients except the one who sent the message
  })
});

server.listen(3000, () => {
  console.log('listening on *:3000');
});