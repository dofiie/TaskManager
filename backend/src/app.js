import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import notFound from './middleware/notFound.js';
import globalErrorHandler from './middleware/globalErrorHandler.js';
import authRoutes from './routes/authRoutes.js';

const app = express()

// Middleware
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://localhost:5177", "http://localhost:5178"],
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use(`/api/auth`, authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

app.use(notFound);
app.use(globalErrorHandler);

export default app;