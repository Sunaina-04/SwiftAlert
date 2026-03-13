const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const incidentRoutes = require('./routes/incidentRoutes');

const app = express();

// Middleware
app.use(cors()); // Allows your React app (Port 5173) to talk to Port 5000
app.use(express.json()); // Essential: This parses the incoming req.body!

app.use('/api', authRoutes);
app.use('/api/incidents', incidentRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});