require('dotenv').config();  // MUST be first

console.log("App starting...");

const express = require('express');
const connect = require('./db/connect');

const app = express();

app.use(express.json());
app.use('/api/authors', require('./routes/authors'));
app.use('/api/books',   require('./routes/books'));

console.log("Before DB connect");

connect()
  .then(() => {
    console.log("DB connected");

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB Error:", err);
  });