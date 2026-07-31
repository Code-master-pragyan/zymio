require('dotenv').config();
const app = require('./app');
require('./models');
const connectDB = require('./config/db');
const logger = require('./utils/logger');

const http = require('http');
const { initSocket } = require('./socket/socket');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// Initialize Socket.io
initSocket(server);

const startServer = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => {
      logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
};

startServer();
