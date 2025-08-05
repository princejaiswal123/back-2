const express = require('express');
  const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes')

const app = express()
app.use(express.json())
 connectDB()
  app.use('/api/orders', orderRoutes)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
