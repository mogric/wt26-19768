
const express = require('express');
const path = require('path');

const app = express();

// Katalog sa lokalno definisanim zapisima
let katalog = [

    { naziv: 'Laptop Lenovo', kategorija: 'Elektronika' },
    { naziv: 'Samsung telefon', kategorija: 'Elektronika' },
    { naziv: 'Monitor LG', kategorija: 'Elektronika' },
    { naziv: 'Tastatura Logitech', kategorija: 'Elektronika' },

    { naziv: 'Crna majica', kategorija: 'Odjeca' },
    { naziv: 'Plave farmerke', kategorija: 'Odjeca' },
    { naziv: 'Zimska jakna', kategorija: 'Odjeca' },

    { naziv: 'Roman Na Drini cuprija', kategorija: 'Knjige' },
    { naziv: 'Mali princ', kategorija: 'Knjige' }

];

// GET ruta za pretragu kataloga
app.get('/pretraga', function(req, res) {

    // Preuzimanje query parametara
    let naziv = req.query.naziv || '';
    let kategorija = req.query.kategorija || 'Sve';

    // Pretraga po nazivu i kategoriji
    let rezultati = katalog.filter(function(proizvod) {

        let odgovaraNaziv = proizvod.naziv
            .toLowerCase()
            .includes(naziv.toLowerCase());

        let odgovaraKategorija =
            kategorija === 'Sve' ||
            proizvod.kategorija === kategorija;

        return odgovaraNaziv && odgovaraKategorija;

    });

    // Vracanje JSON rezultata
    res.json(rezultati);

});

// Prikaz HTML stranice
app.get('/', function(req, res) {

    res.sendFile(path.join(__dirname, 'index.html'));

});

app.listen(3002, function() {
    console.log('Server radi na portu 3002');
});
