
const express = require('express');

const app = express();

let ponude = [
    { id: 1, naziv: 'Laptop', cijena: 1500 },
    { id: 2, naziv: 'Telefon', cijena: 900 },
    { id: 3, naziv: 'Monitor', cijena: 400 },
    { id: 4, naziv: 'Tastatura', cijena: 100 }
];

// Ruta za izvjestaj
app.get('/ponude/izvjestaj', function(req, res) {

    let ukupanBroj = ponude.length;

    let ukupnaVrijednost = ponude.reduce(function(suma, p) {
        return suma + p.cijena;
    }, 0);

    res.json({
        brojPonuda: ukupanBroj,
        ukupnaVrijednost: ukupnaVrijednost
    });
});

// Ruta za pojedinacnu ponudu
app.get('/ponude/:id', function(req, res) {

    let id = Number(req.params.id);

    let ponuda = ponude.find(function(p) {
        return p.id === id;
    });

    if (!ponuda) {
        res.status(404).json({
            greska: 'Ponuda nije pronadjena.'
        });
        return;
    }

    res.json(ponuda);
});

app.listen(8080);
