const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const leadRoutes = require('./routes/leadRoutes');
require('dotenv').config();

const app = express();
connectDB();
app.use(cors());
app.use(express.json());
app.use('/api', leadRoutes);

app.listen(process.env.PORT || 5000, ()=>console.log(`Server is Running on the port ${process.env.PORT}`));