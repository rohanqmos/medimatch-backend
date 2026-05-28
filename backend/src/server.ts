import dotenv from 'dotenv';
dotenv.config();

import { app } from './app';

const PORT = parseInt(process.env.PORT || '4000', 10);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`${process.env.APP_NAME || 'MediMatch Backend'} running on port ${PORT}`);
});