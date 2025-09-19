console.log("🚀 Running server.js with routes loaded...");

const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// DB connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Admin@3306',
  database: 'portfolioDB'
});

// Home route
app.get('/', (req, res) => {
  res.send(`
    <h2>Contact Form</h2>
    <form method="POST" action="/contact">
      <input type="text" name="name" placeholder="Your Name" required/><br>
      <input type="email" name="email" placeholder="Your Email" required/><br>
      <textarea name="message" placeholder="Your Message"></textarea><br>
      <button type="submit">Send</button>
    </form>
  `);
});

// Insert into DB
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  db.query(
    'INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)',
    [name, email, message],
    (err) => {
      if (err) {
        console.error(err);
        res.send('❌ Error saving message');
      } else {
        res.send('✅ Message saved successfully!');
      }
    }
  );
});

// Show all messages
app.get('/messages', (req, res) => {
  db.query('SELECT * FROM contacts', (err, results) => {
    if (err) {
      console.error(err);
      res.send('❌ Error fetching messages');
    } else {
      res.json(results);
    }
  });
});

// Test route
app.get('/test', (req, res) => {
  res.send("✅ Test route working!");
});

// Start server
app.listen(3000, () => {
  console.log('🚀 Server running at http://localhost:3000');
});
n