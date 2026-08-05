require('dotenv').config()

const express = require('express');
const app = express();
const port = 5000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/login', (req, res) => {
  res.send('<h1>please use Login Page</h1>');
});
app.get('/youtube', (req, res) => {
  res.send('<h2>please use youtube Page</h2>');
});
app.listen(process.env.PORT || port, () => {
  console.log(`Example app listening on port ${port}`);
});