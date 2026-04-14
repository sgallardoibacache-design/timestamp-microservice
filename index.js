const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.static('public'));

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

function getDateObject(dateString) {
  if (!dateString) return new Date();

  if (/^-?\d+$/.test(dateString)) {
    return new Date(parseInt(dateString, 10));
  }

  return new Date(dateString);
}

function buildResponse(date) {
  return {
    unix: date.getTime(),
    utc: date.toUTCString()
  };
}

app.get('/api', (req, res) => {
  const date = new Date();
  res.json(buildResponse(date));
});

app.get('/api/', (req, res) => {
  const date = new Date();
  res.json(buildResponse(date));
});

app.get('/api/:date', (req, res) => {
  const date = getDateObject(req.params.date);

  if (isNaN(date.getTime())) {
    return res.json({ error: 'Invalid Date' });
  }

  res.json(buildResponse(date));
});

app.listen(port, () => {
  console.log(`Your app is listening on port ${port}`);
});
