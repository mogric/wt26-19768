const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Podrazumijevani format kada parametar "format" nedostaje
const PODRAZUMIJEVANI_FORMAT = 'json';

// Čita podaci.csv (prvi red je zaglavlje) i računa sažetak
function napraviSazetak(csv) {
  const redovi = csv.split(/\r?\n/).filter(function (r) { return r.trim() !== ''; });
  const zapisi = redovi.slice(1).map(function (r) { return r.split(','); });

  let ukupnoSati = 0;
  let ukupnoJedinica = 0;
  zapisi.forEach(function (z) {
    ukupnoSati += parseFloat(z[1]);
    ukupnoJedinica += parseInt(z[2], 10);
  });

  if (isNaN(ukupnoSati) || isNaN(ukupnoJedinica)) {
    throw new Error('Neispravni podaci u podaci.csv');
  }

  return {
    broj_zapisa: zapisi.length,
    ukupno_sati: ukupnoSati,
    ukupno_zavrsenih_jedinica: ukupnoJedinica,
    prosjecno_sati_po_zapisu: Math.round((ukupnoSati / zapisi.length) * 100) / 100
  };
}

// Pretvara objekat u jednostavan XML
function uXml(korijen, obj) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<' + korijen + '>\n';
  Object.keys(obj).forEach(function (k) {
    xml += '  <' + k + '>' + obj[k] + '</' + k + '>\n';
  });
  return xml + '</' + korijen + '>';
}

http.createServer(function (req, res) {
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Dozvoljena je samo GET metoda.');
    return;
  }

  // Parametre URL-a čitamo pomoću url modula
  const adresa = new url.URL(req.url, 'http://localhost:8080');

  if (adresa.pathname !== '/sazetak') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Ruta nije pronađena. Koristite /sazetak?format=json ili /sazetak?format=xml');
    return;
  }

  let format = adresa.searchParams.get('format');
  if (format === null) {
    format = PODRAZUMIJEVANI_FORMAT;
  }
  format = format.toLowerCase();

  // Nepodržan format: ne vraćamo sažetak nego jasnu poruku o grešci
  if (format !== 'json' && format !== 'xml') {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      greska: 'Nepodržan format: "' + format + '". Podržani formati su json i xml.'
    }));
    return;
  }

  fs.readFile(path.join(__dirname, 'podaci.csv'), 'utf-8', function (err, csv) {
    let sazetak;
    try {
      if (err) throw err;
      sazetak = napraviSazetak(csv);
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Greška pri čitanju podataka.');
      return;
    }

    if (format === 'xml') {
      res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
      res.end(uXml('sazetak', sazetak));
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(sazetak));
    }
  });
}).listen(8080);

console.log('Server radi na http://localhost:8080');
