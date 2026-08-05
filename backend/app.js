const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middlewares/errorHandler');
const notFound = require('./middlewares/notFound');

// Route imports
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const notificationRoutes = require('./routes/notification.routes');
const recipeRoutes = require('./routes/recipe.routes');
const feedRoutes = require('./routes/feed.routes');
const profileRoutes = require('./routes/profile.routes');
const aiRoutes = require('./routes/ai.routes');
const mealRoutes = require('./routes/meal.routes');
const searchRoutes = require('./routes/search.routes');
const uploadRoutes = require('./routes/upload.routes');
const likeRoutes = require('./routes/like.routes');
const { postCommentRouter, commentActionRouter } = require('./routes/comment.routes');
const { savedActionRouter, savedQueryRouter } = require('./routes/saved.routes');
const shareRoutes = require('./routes/share.routes');
const tipRoutes = require('./routes/tip.routes');
const earningsRoutes = require('./routes/earnings.routes');
const webhookRoutes = require('./routes/webhook.routes');
const exploreRoutes = require('./routes/explore.routes');
const groceryRoutes = require('./routes/grocery.routes');

const app = express();

// Middlewares
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is healthy' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/recipes', recipeRoutes);
app.use('/api/feed', feedRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/share', shareRoutes);
app.use('/api/tips', tipRoutes);
app.use('/api/earnings', earningsRoutes);
app.use('/api/webhooks', webhookRoutes);
app.use('/api/explore', exploreRoutes);
app.use('/api/grocery', groceryRoutes);

// Post interactions
app.use('/api/posts', likeRoutes);
app.use('/api/posts', savedActionRouter);
app.use('/api/posts', postCommentRouter);

// Other
app.use('/api/saved', savedQueryRouter);
app.use('/api/comments', commentActionRouter);


// Error Handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;