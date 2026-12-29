// POČETNA (NESIGURNA) verzija: server šalje sve podatke, a stranica ih samo skriva CSS-om.
// Služi samo za poređenje sa server.js.
const express = require('express');
const path = require('path');
const db = require('../db');

const app = express();
app.use(express.static(path.join(__dirname, 'public_pocetni')));

function greskaBaze(res, err) {
  console.error(err);
  res.status(500).json({ poruka: 'Greška pri radu s bazom podataka.' });
}

app.get('/prijave', (req, res) => {
  db.query('SELECT * FROM prijave', (err, redovi) => {
    if (err) return greskaBaze(res, err);
    res.json(redovi);
  });
});

app.get('/prijave/:id', (req, res) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ poruka: 'Neispravan identifikator.' });
  }

  db.query('SELECT * FROM prijave WHERE id = ?', [Number(req.params.id)], (err, redovi) => {
    if (err) return greskaBaze(res, err);
    if (redovi.length === 0) {
      return res.status(404).json({ poruka: 'Prijava ne postoji.' });
    }
    res.json(redovi[0]);
  });
});

app.listen(3000, '127.0.0.1', () => console.log('Server radi na http://localhost:3000'));
