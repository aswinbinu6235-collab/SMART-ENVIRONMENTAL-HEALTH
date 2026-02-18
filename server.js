const express = require('express');
const app = express();
const PORT = 5000;

app.use(express.json());

let sensorData = {};

app.post('/api/data', (req, res) => {
    sensorData = req.body;
    console.log("Received Data:", sensorData);
    res.send("Data received");
});

app.get('/api/data', (req, res) => {
    res.json(sensorData);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
