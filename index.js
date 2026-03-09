import express from 'express';
const app = express();
const port = process.env.port || 3001;

app.get('/', (req, res) => {
  res.send('Hello to what?');
});
app.get('/:message', (req, res) => {
  res.send(`Hello ${req.params.message}!`);
});
const server = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
