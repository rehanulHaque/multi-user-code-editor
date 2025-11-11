import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
const app = express()
const server = createServer(app)

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
})


io.on('connection', (socket) => {
  console.log('a user connected')

  socket.on('join_room', ({ roomId, username }) => {
    // Join the specified room
    socket.join(roomId)
    
    // Store username in socket data
    socket.data.username = username

    // Notify others in the room that a new user has joined
    io.to(roomId).emit('user_joined', {
      username,
      message: `${username} has joined the room`
    })

    // Log for debugging
    console.log(`${username} joined room ${roomId}`)
  })

  socket.on("doc_changed", ({roomId, data}) => {
    socket.broadcast.to(roomId).emit("new_doc", {roomId, data})
  })
  socket.on("doc_html", ({roomId, data}) => {
    socket.broadcast.to(roomId).emit("new_html", {roomId, data})
  })
  socket.on("doc_css", ({roomId, data}) => {
    socket.broadcast.to(roomId).emit("new_css", {roomId, data})
  })
  socket.on("doc_javascript", ({roomId, data}) => {
    socket.broadcast.to(roomId).emit("new_javascript", {roomId, data})
  })

  socket.on('disconnect', () => {
    console.log('user disconnected:', socket.data.username)
  })
})

server.listen(3000, () => {
  console.log(`listening on *:${3000}`)
})