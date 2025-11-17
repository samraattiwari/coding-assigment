const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const projectsRoute = require('./routes/projects');
const clientsRoute = require('./routes/clients');
const contactsRoute = require('./routes/contacts');
const subsRoute = require('./routes/subscribers');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/projects', projectsRoute);
app.use('/api/clients', clientsRoute);
app.use('/api/contacts', contactsRoute);
app.use('/api/subscribers', subsRoute);

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGODB_URI || 'mongodb://localhost:27017/fullstack';

mongoose.connect(MONGO, { useNewUrlParser:true, useUnifiedTopology:true })
  .then(()=> {
    console.log('Connected to MongoDB');
    app.listen(PORT, ()=> console.log('Server running on port', PORT));
  })
  .catch(err=> { console.error('MongoDB connection error', err); process.exit(1); });
