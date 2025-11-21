const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- MONGODB CONNECTION ---
// We connect to 'mongo' because that will be the service name in docker-compose
// --- MONGODB CONNECTION ---
// Use the Cloud URI if available, otherwise fallback to local Docker
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/ace_carnival';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Define the Schema (The Blueprint for data)
const registrationSchema = new mongoose.Schema({
    fullName: String,
    email: String,
    phone: String,
    event: String,
    teamName: String,
    timestamp: { type: Date, default: Date.now }
});

const Registration = mongoose.model('Registration', registrationSchema);

// --- ROUTES ---

app.get('/', (req, res) => {
    res.json({ status: 'ACE Backend & MongoDB are Active!' });
});

// POST: Save new registration
app.post('/api/register', async (req, res) => {
    try {
        const newData = new Registration(req.body);
        await newData.save(); // Saves to permanent database
        
        console.log('Saved to DB:', req.body.fullName);
        res.status(201).json({ message: 'Registration Saved Successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to save data' });
    }
});

// GET: Retrieve all registrations (Optional, for testing)
app.get('/api/register', async (req, res) => {
    const allData = await Registration.find().sort({ timestamp: -1 });
    res.json(allData);
});

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});