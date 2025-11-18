const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// 1. Make the 'public' folder (images, CSS, JS) accessible
app.use(express.static(path.join(__dirname, 'public')));

// 2. Define routes to serve each HTML page

// Homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'index.html'));
});

// Services page
app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'services.html'));
});

// Investments page
app.get('/investments', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'investments.html'));
});

// About page
app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'about.html'));
});

// Contact page
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'contact.html'));
});

// How It Works page
app.get('/how-it-works', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'how-it-works.html'));
});

// List a Business page
app.get('/list', (req, res) => {
  res.sendFile(path.join(__dirname, 'pages', 'list.html'));
});

// 3. Handle 404 Errors (Optional but clean)
app.use((req, res) => {
  res.status(404).send('404 - Page Not Found');
});

// 4. Start the server
app.listen(port, () => {
  console.log(`✅ Majuu server running at: http://localhost:${port}`);
});
