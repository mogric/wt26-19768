
const express = require('express');
const path = require('path');

const app = express();

// Omogucavamo primanje JSON podataka
app.use(express.json());

// Omogucavamo primanje podataka iz HTML forme
app.use(express.urlencoded({ extended: true }));

// Prag trajanja aktivnosti
const PRAG = 60;

// GET ruta za prikaz forme
app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

// POST ruta za procjenu aktivnosti
app.post('/procjena', function(req, res) {

    let naziv = req.body.naziv;
    let trajanje = Number(req.body.trajanje);

    // Provjera naziva aktivnosti
    if (typeof naziv !== 'string' || naziv.trim() === '') {
        res.status(400).json({
            greska: 'Naziv aktivnosti je obavezan.'
        });
        return;
    }

    // Provjera trajanja
    if (!Number.isFinite(trajanje) || trajanje <= 0) {
        res.status(400).json({
            greska: 'Trajanje mora biti pozitivan konacan broj.'
        });
        return;
    }

    // Procjena aktivnosti
    let oznaka;

    if (trajanje <= PRAG) {
        oznaka = 'kratka';
    } else {
        oznaka = 'duga';
    }

    // Slanje odgovora
    res.json({
        naziv: naziv,
        oznaka: oznaka
    });

});

app.listen(8080);
