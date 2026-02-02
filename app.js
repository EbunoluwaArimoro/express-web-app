const express = require('express');
const path = require('path');
const checkTime = require('./middleware/checkTime');

const app = express();

// 1. Use the time-check middleware for ALL routes
app.use(checkTime);

// 2. Tell Express where your CSS is (the public folder)
app.use(express.static(path.join(__dirname, 'public')));

// 3. Define the routes for your 3 pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'home.html')));
app.get('/services', (req, res) => res.sendFile(path.join(__dirname, 'views', 'services.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'views', 'contact.html')));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));