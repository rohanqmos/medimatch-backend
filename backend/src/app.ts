import express from 'express';
import cors from 'cors';
import { json, urlencoded } from 'express';

import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import matchRoutes from './routes/match.routes';
import profileRoutes from './routes/profile.routes';
import healthRoutes from './routes/healthRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: false }));

/**
 * Mount API routes
 */
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api', healthRoutes);

app.use(errorHandler);

export { app };
