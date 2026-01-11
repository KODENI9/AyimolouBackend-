import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import orderRoutes from './routes/orderRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


// Routes Orders
app.use('/api/orders', orderRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Ayimolou Backend tourne sur http://localhost:${PORT}`);
});