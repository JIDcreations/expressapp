// app.js
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';

// import your actual routers with matching names
import mainRoutes from './route/mainRoutes.js';   // serves "/"
import infoRoutes from './route/info.js';         // serves "/api/info"
import messagesRoute from './route/messages.js';  // serves "/api/messages"
import userRouter from './route/users.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Routes (use the SAME identifiers you imported)
app.use('/', mainRoutes);
app.use('/api/info', infoRoutes);
app.use('/api/messages', messagesRoute);
app.use('/api/users', userRouter);


// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

