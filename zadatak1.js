const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer(function (req, res) {
  // Zadatak traži odgovor samo na GET zahtjev
  if (req.method !== 'GET') {
    res.writeHead(405, {
      Allow: 'GET',
      'Content-Type': 'text/plain; charset=utf-8'
    });
    res.end('Dozvoljena je samo GET metoda.');
    return;
  }

  fs.readFile(path.join(__dirname, 'imenik.txt'), function (err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ greska: 'Datoteka imenik.txt se ne može pročitati.' }));
      return;
    }

    // buffer -> string, pa string -> redovi (prazni redovi se preskaču)
    const redovi = data
      .toString('utf-8')
      .split(/\r?\n/)
      .filter(function (red) { return red.trim() !== ''; });

    // svaki red: ime,prezime,adresa,broj telefona
    const imenik = redovi.map(function (red) {
      const polja = red.split(',');
      return {
        ime: (polja[0] || '').trim(),
        prezime: (polja[1] || '').trim(),
        adresa: (polja[2] || '').trim(),
        broj_telefona: (polja[3] || '').trim()
      };
    });

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(imenik));
  });
}).listen(8080);

console.log('Server radi na http://localhost:8080');
