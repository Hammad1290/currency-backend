import express from 'express';
import cors from 'cors';
import currencyRoutes from './routes/currency.route';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/currency', currencyRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});