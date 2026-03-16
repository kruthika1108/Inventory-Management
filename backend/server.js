require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const userRouter = require('./routes/UserRouter');
const productRouter = require('./routes/ProductRouter');
const stockRouter = require('./routes/StockRouter');
const reportRouter = require('./routes/ReportRouter');
const exportRouter = require('./routes/ExportRouter');

// Category Router
const categoryRouter = require('./routes/categoryRoutes');

// Supplier Router
const supplierRouter = require('./routes/SupplierRouter');

// NEW: Chat AI Router
const chatRouter = require('./routes/ChatRouter');

const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 3000;


// ================= SECURITY =================

app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5000,
});

app.use(limiter);


// ================= MIDDLEWARE =================

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());


// ================= DATABASE =================

mongoose.connect(process.env.MONGO_URI)
.then(() => {

  console.log('MongoDB connected');

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

})
.catch((err) => console.log(err));


// ================= ROUTES =================

app.use('/api/auth', userRouter);

app.use('/api/products', productRouter);

app.use('/api/stock', stockRouter);

app.use('/api/reports', reportRouter);

app.use('/api/export', exportRouter);

// Categories API
app.use('/api/categories', categoryRouter);

// Suppliers API
app.use('/api/suppliers', supplierRouter);

// AI Help Chat API
app.use('/api/chat', chatRouter);


// ================= ERROR HANDLER =================

const globalErrorHandler = require('./middlewares/GlobalErrorHandler');
app.use(globalErrorHandler);