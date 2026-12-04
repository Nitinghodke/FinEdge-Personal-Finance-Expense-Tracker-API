const express = require('express');
const router = require('./routes/userRoute')

const app = express();

app.use(express.json());

app.use('/api/v1/users',router)

app.get('/', (req, res) => {
    res.send('FinEdge is running successfully!');
});

module.exports = app;