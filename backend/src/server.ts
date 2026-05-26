import { app } from './app';
import dotenv from 'dotenv';
dotenv.config();

const PORT = parseInt(process.env.PORT || '4000', 10);

app.listen(PORT, () => {
  console.log(`${process.env.APP_NAME || 'MediMatch Backend'} running on port ${PORT}`);
});
