const { Server } = require('socket.io');
const cookie = require('cookie');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

let io;

const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL,
      credentials: true
    }
  });

  io.use((socket, next) => {
    try {
      const cookies = cookie.parse(socket.request.headers.cookie || '');
      const token = cookies.jwt;

      if (!token) {
        return next(new Error('Authentication error: No token'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    logger.info(`User connected to socket: ${socket.userId}`);
    
    // Join a room specific to the user
    socket.join(socket.userId);

    // Join a post-specific room (for real-time comments)
    socket.on('join-post', ({ postId }) => {
      if (postId) {
        socket.join(`post:${postId}`);
        logger.info(`User ${socket.userId} joined room post:${postId}`);
      }
    });

    // Leave a post-specific room
    socket.on('leave-post', ({ postId }) => {
      if (postId) {
        socket.leave(`post:${postId}`);
        logger.info(`User ${socket.userId} left room post:${postId}`);
      }
    });

    socket.on('disconnect', () => {
      logger.info(`User disconnected from socket: ${socket.userId}`);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

module.exports = { initSocket, getIO };
