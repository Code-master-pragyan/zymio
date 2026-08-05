require('dotenv').config();

// CRITICAL SAFETY CHECK for Demo Mode
if (process.env.PAYMENTS_MODE === 'test') {
  if (process.env.RAZORPAY_KEY_ID?.startsWith('rzp_live_')) {
    console.error('FATAL ERROR: Live Razorpay key detected while in PAYMENTS_MODE=test. Refusing to start to prevent real money processing.');
    process.exit(1);
  }
} else {
  console.warn('WARNING: PAYMENTS_MODE is not set to test. Proceed with caution.');
}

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
