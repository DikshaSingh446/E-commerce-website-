import path from 'path'; // 🚩 1. Path module import kiya
import express from 'express';
import dotenv from 'dotenv';
import colors from 'colors';
import cors from 'cors'; 
import cookieParser from 'cookie-parser'; 
import connectDB from './config/db.js';

// Routes Import
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js'; // 🚩 2. Upload route import kiya

// Middleware Import
import { notFound, errorHandler } from './middleware/errormiddleware.js';

// Config & DB Connection
dotenv.config();
connectDB();

const app = express();

// 1. Middlewares
app.use(cors()); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); 

// 2. Routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/upload', uploadRoutes); // 🚩 3. Upload endpoint add kiya

// 🚩 4. Uploads folder ko "Public/Static" banaya taaki browser images dekh sake
const __dirname = path.resolve(); 
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// 3. Error Handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => 
  console.log(`🚀 Server running on port ${PORT}`.yellow.bold)
);