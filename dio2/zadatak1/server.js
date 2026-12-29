const express = require('express');
const path = require('path');
const db = require('../db');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Prihvata samo pozitivan cijeli broj (npr. 3 ili "3"), inače vraća null
function pozitivanCijeliBroj(vrijednost) {
  if (typeof vrijednost !== 'number' && typeof vrijednost !== 'string') return null;
  if (!/^[1-9]\d*$/.test(String(vrijednost))) return null;
  const broj = Number(vrijednost);
  return Number.isSafeInteger(broj) ? broj : null;
}

function greskaBaze(res, err) {
  console.error(err);
  res.status(500).json({ poruka: 'Greška pri radu s bazom podataka.' });
}

// Pregled trenutne količine jednog artikla
app.get('/artikli/:id', (req, res) => {
  const id = pozitivanCijeliBroj(req.params.id);
  if (id === null) {
    return res.status(400).json({ poruka: 'Neispravan identifikator artikla.' });
  }

  db.query('SELECT id, naziv, kolicina FROM artikli WHERE id = ?', [id], (err, redovi) => {
    if (err) return greskaBaze(res, err);
    if (redovi.length === 0) {
      return res.status(404).json({ poruka: 'Artikal ne postoji.' });
    }
    res.json(redovi[0]);
  });
});

// Izdavanje artikla
app.post('/izdaj', (req, res) => {
  const tijelo = req.body || {};
  const id = pozitivanCijeliBroj(tijelo.id);
  const kolicina = pozitivanCijeliBroj(tijelo.kolicina);

  if (id === null) {
    return res.status(400).json({ poruka: 'Neispravan identifikator artikla.' });
  }
  if (kolicina === null) {
    return res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj.' });
  }

  db.query('SELECT kolicina FROM artikli WHERE id = ?', [id], (err, redovi) => {
    if (err) return greskaBaze(res, err);
    if (redovi.length === 0) {
      return res.status(404).json({ poruka: 'Artikal ne postoji.' });
    }

    // Uslov kolicina >= ? je u samom UPDATE-u, pa ni dva istovremena zahtjeva
    // ne mogu spustiti količinu ispod nule
    db.query(
      'UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?',
      [kolicina, id, kolicina],
      (err, rezultat) => {
        if (err) return greskaBaze(res, err);
        if (rezultat.affectedRows === 0) {
          return res.status(409).json({ poruka: 'Nema dovoljno artikala na zalihama.' });
        }
        res.json({ poruka: `Uspješno izdato: ${kolicina}.` });
      }
    );
  });
});

app.listen(3000, () => console.log('Server radi na http://localhost:3000'));
