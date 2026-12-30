// POČETNA (NESIGURNA) verzija: šalje sve podatke, a stranica ih samo skriva CSS-om
const express = require('express');
const path = require('path');
const { Prijava } = require('../modeli');

const app = express();
app.use(express.static(path.join(__dirname, 'public_pocetni')));

function greskaBaze(res, err) {
  console.error(err);
  res.status(500).json({ poruka: 'Greška pri radu s bazom podataka.' });
}

app.get('/prijave', async (req, res) => {
  try {
    res.json(await Prijava.findAll());
  } catch (err) {
    greskaBaze(res, err);
  }
});

app.get('/prijave/:id', async (req, res) => {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ poruka: 'Neispravan identifikator.' });
  }
  try {
    const prijava = await Prijava.findByPk(Number(req.params.id));
    if (!prijava) return res.status(404).json({ poruka: 'Prijava ne postoji.' });
    res.json(prijava);
  } catch (err) {
    greskaBaze(res, err);
  }
});

app.listen(3000, '127.0.0.1', () => console.log('Server radi na http://localhost:3000'));
