
const express = require('express');
const path = require('path');

const app = express();

// Podaci o resursima
let sala1 = {
    naziv: 'Sala 1',
    slobodnaMjesta: 15
};

let sala2 = {
    naziv: 'Sala 2',
    slobodnaMjesta: 8
};

// GET ruta za prvu salu
app.get('/sala1', function(req, res) {

    res.json(sala1);

});

// GET ruta za drugu salu
app.get('/sala2', function(req, res) {

    res.json(sala2);

});

// Prikaz HTML stranice
app.get('/', function(req, res) {

    res.sendFile(path.join(__dirname, 'index.html'));

});

app.listen(3001, function() {
    console.log('Server radi na portu 3001');
});
