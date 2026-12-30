const express = require('express');
const path = require('path');
const { Op } = require('sequelize');
const { sequelize, Artikal } = require('../modeli');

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

app.get('/artikli/:id', async (req, res) => {
  const id = pozitivanCijeliBroj(req.params.id);
  if (id === null) {
    return res.status(400).json({ poruka: 'Neispravan identifikator artikla.' });
  }
  try {
    const artikal = await Artikal.findByPk(id);
    if (!artikal) return res.status(404).json({ poruka: 'Artikal ne postoji.' });
    res.json(artikal);
  } catch (err) {
    greskaBaze(res, err);
  }
});

app.post('/izdaj', async (req, res) => {
  const tijelo = req.body || {};
  const id = pozitivanCijeliBroj(tijelo.id);
  const kolicina = pozitivanCijeliBroj(tijelo.kolicina);

  if (id === null) {
    return res.status(400).json({ poruka: 'Neispravan identifikator artikla.' });
  }
  if (kolicina === null) {
    return res.status(400).json({ poruka: 'Količina mora biti pozitivan cijeli broj.' });
  }

  try {
    const artikal = await Artikal.findByPk(id);
    if (!artikal) return res.status(404).json({ poruka: 'Artikal ne postoji.' });

    // Umanjenje i provjera zaliha u jednom UPDATE-u, da količina ne ode u minus
    const [promijenjeno] = await Artikal.update(
      { kolicina: sequelize.literal(`kolicina - ${kolicina}`) },
      { where: { id, kolicina: { [Op.gte]: kolicina } } }
    );
    if (promijenjeno === 0) {
      return res.status(409).json({ poruka: 'Nema dovoljno artikala na zalihama.' });
    }
    res.json({ poruka: `Uspješno izdato: ${kolicina}.` });
  } catch (err) {
    greskaBaze(res, err);
  }
});

app.listen(3000, () => console.log('Server radi na http://localhost:3000'));
