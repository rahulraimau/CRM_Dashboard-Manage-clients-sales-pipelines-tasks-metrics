// Simple Express server with sample routes and optional MongoDB connection.
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

// Simple in-memory fallback data (used if MongoDB not configured)
const sampleClients = require('./sample-data/clients.json');
const sampleDeals = require('./sample-data/deals.json');
const sampleTasks = require('./sample-data/tasks.json');

// Basic routes
app.get('/api/health', (req, res) => res.json({status: 'ok'}));

app.get('/api/clients', (req, res) => {
  res.json(sampleClients);
});

app.get('/api/deals', (req, res) => {
  res.json(sampleDeals);
});

app.get('/api/tasks', (req, res) => {
  res.json(sampleTasks);
});

// Connect to MongoDB if MONGODB_URI provided
const MONGODB_URI = process.env.MONGODB_URI;
if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI, {useNewUrlParser: true, useUnifiedTopology: true})
    .then(()=> {
      console.log('Connected to MongoDB');
      // (In a complete app you'd define schemas and use real DB)
    })
    .catch(err => console.log('MongoDB connection error:', err.message));
} else {
  console.log('MONGODB_URI not provided — running with sample in-memory data');
}

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
