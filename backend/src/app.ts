import express from 'express';
import cors from 'cors';
import { json, urlencoded } from 'express';
import healthRoutes from './routes/healthRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: false }));

app.use('/api', healthRoutes);
app.use(errorHandler);

export default app;
