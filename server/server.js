const express = require('express');
const http = require('http');
const cors = require('cors');
const dotenv = require('dotenv');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // In production, replace with frontend URL
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Socket.io for Real Time Chat
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join_room', (patientId) => {
    socket.join(patientId);
    console.log(`User ${socket.id} joined room: ${patientId}`);
  });

  socket.on('send_message', (data) => {
    // Expected data: { room: patientId, message: "...", senderId: "...", senderRole: "Doctor" }
    socket.to(data.room).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Test Route
app.get('/', (req, res) => {
  res.send('AI Disease Prediction API is running...');
});

const PORT = process.env.PORT || 5000;

// Connect DB and Start Server
// Uncomment connectDB() once MongoDB URI is provided in .env
const startServer = async () => {
  try {
    // await connectDB(); 
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

startServer();
