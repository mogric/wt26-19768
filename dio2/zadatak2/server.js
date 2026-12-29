// KONAČNA verzija: iz baze se uzimaju samo javne kolone.
const express = require('express');
const path = require('path');
const db = require('../db');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

function greskaBaze(res, err) {
  console.error(err);
  res.status(500).json({ poruka: 'Greška pri radu s bazom podataka.' });
}

app.get('/prijave', (req, res) => {
  db.query('SELECT id, naziv FROM prijave', (err, redovi) => {
    if (err) return greskaBaze(res, err);
    res.json(redovi.map((p) => ({ id: p.id, naziv: p.naziv })));
  });
});

app.get('/prijave/:id', (req, res) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ poruka: 'Neispravan identifikator.' });
  }

  db.query('SELECT id, naziv FROM prijave WHERE id = ?', [Number(req.params.id)], (err, redovi) => {
    if (err) return greskaBaze(res, err);
    if (redovi.length === 0) {
      return res.status(404).json({ poruka: 'Prijava ne postoji.' });
    }
    res.json({ id: redovi[0].id, naziv: redovi[0].naziv });
  });
});

app.listen(3000, '127.0.0.1', () => console.log('Server radi na http://localhost:3000'));
