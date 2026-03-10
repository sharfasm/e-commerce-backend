require('dotenv').config();
const express = require('express')
const cors = require('cors')

const brandRoutes = require('./routes/brandRoutes')

const app = express()

const corsOptions = {
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions))
app.use(express.json())

app.use('/api', brandRoutes)

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
