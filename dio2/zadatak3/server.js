const express = require('express');
const path = require('path');
const db = require('../db');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

// Grupisanje i sabiranje se radi u JavaScriptu, bez SQL agregacijskih funkcija
function napraviPregled(stavke) {
  const grupe = new Map();
  let ukupnaKolicina = 0;

  stavke.forEach((s) => {
    if (!grupe.has(s.kategorija)) {
      grupe.set(s.kategorija, { kategorija: s.kategorija, brojStavki: 0, zbirKolicina: 0 });
    }
    const grupa = grupe.get(s.kategorija);
    grupa.brojStavki += 1;
    grupa.zbirKolicina += s.kolicina;
    ukupnaKolicina += s.kolicina;
  });

  return {
    kategorije: Array.from(grupe.values()),
    ukupnoStavki: stavke.length,
    ukupnaKolicina: ukupnaKolicina
  };
}

app.get('/pregled', (req, res) => {
  db.query('SELECT kategorija, kolicina FROM stavka', (err, redovi) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ poruka: 'Greška prilikom izvršavanja SQL upita.' });
    }
    if (redovi.length === 0) {
      return res.json({ poruka: 'Evidencija je prazna.' });
    }
    res.json(napraviPregled(redovi));
  });
});

app.listen(3000, () => console.log('Server radi na http://localhost:3000'));
