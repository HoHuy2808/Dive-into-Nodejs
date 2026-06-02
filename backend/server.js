const express = require('express');
const usersRoute = require('./routes/customer.router')


const app = express();
const PORT = 2808;

app.use(express.json())

// API Routes
app.use('/customer', usersRoute)

app.listen(PORT, () => console.log(`Server running on port: http://localhost:${PORT}`));

