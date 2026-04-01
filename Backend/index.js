const express = require('express')
const cors = require('cors');
const connectDB = require('./src/config/db.js');
const router = require('./src/routes/route.js');

// Database Connect
connectDB();

// App Init
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// API Routes
app.use("/api", router);

// Port
const Port = 5000;

// Server Start
app.listen(Port, () => {
  console.log(`Server running on port ${Port} 🔥`);
});
