// KONAČNA verzija: iz baze se uzimaju samo javne kolone
const express = require('express');
const path = require('path');
const { Prijava } = require('../modeli');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

// Kolone koje smiju vidjeti svi
const JAVNA_POLJA = ['id', 'naziv'];

function greskaBaze(res, err) {
  console.error(err);
  res.status(500).json({ poruka: 'Greška pri radu s bazom podataka.' });
}

app.get('/prijave', async (req, res) => {
  try {
    res.json(await Prijava.findAll({ attributes: JAVNA_POLJA }));
  } catch (err) {
    greskaBaze(res, err);
  }
});

app.get('/prijave/:id', async (req, res) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ poruka: 'Neispravan identifikator.' });
  }
  try {
    const prijava = await Prijava.findByPk(Number(req.params.id), { attributes: JAVNA_POLJA });
    if (!prijava) return res.status(404).json({ poruka: 'Prijava ne postoji.' });
    res.json(prijava);
  } catch (err) {
    greskaBaze(res, err);
  }
});

app.listen(3000, '127.0.0.1', () => console.log('Server radi na http://localhost:3000'));
