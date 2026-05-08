const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(express.static(path.join(__dirname)));

app.get('/', function (req, res) {
  res.render('index', {
    title: 'Food Blog'
  });
});

app.listen(PORT, function () {
  console.log(`Server is running at http://localhost:${PORT}`);
});
