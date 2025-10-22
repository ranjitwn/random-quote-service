const express = require('express');
const app = express();

// In-memory quote list
const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don't let yesterday take up too much of today.",
  "It’s not whether you get knocked down, it’s whether you get up.",
  "Failure will never overtake me if my determination to succeed is strong enough.",
  "The harder you work for something, the greater you’ll feel when you achieve it."
];

// Endpoint to return a random quote
app.get('/quote', (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

// Ping endpoint
app.get('/ping', (req, res) => {
  res.send('pong');
});

// Start the service
const port = 3003;
app.listen(port, () => {
  console.log(`Random Quote Service running at http://localhost:${port}/`);
});
