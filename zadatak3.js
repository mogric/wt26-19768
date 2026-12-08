const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Zamjena posebnih XML znakova
function escXml(tekst) {
  return String(tekst)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Pretvara objekat u jednostavan XML
function uXml(korijen, obj) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<' + korijen + '>\n';
  Object.keys(obj).forEach(function (k) {
    xml += '  <' + k + '>' + escXml(obj[k]) + '</' + k + '>\n';
  });
  return xml + '</' + korijen + '>';
}

function posalji(res, status, korijen, obj, dodatnaZaglavlja) {
  const zaglavlja = Object.assign(
    { 'Content-Type': 'application/xml; charset=utf-8' },
    dodatnaZaglavlja || {}
  );
  res.writeHead(status, zaglavlja);
  res.end(uXml(korijen, obj));
}

http.createServer(function (req, res) {
  const adresa = new url.URL(req.url, 'http://localhost:8080');

  if (adresa.pathname !== '/provjera') {
    posalji(res, 404, 'greska', { poruka: 'Ruta nije pronađena. Koristite POST /provjera' });
    return;
  }

  // Druge metode: 405 + Allow: POST
  if (req.method !== 'POST') {
    posalji(res, 405, 'greska', { poruka: 'Dozvoljena je samo POST metoda.' }, { Allow: 'POST' });
    return;
  }

  // Tijelo zahtjeva dolazi u dijelovima (event data), a cijelo je tek na end
  let tijeloZahtjeva = '';
  req.setEncoding('utf8');
  req.on('data', function (dio) {
    tijeloZahtjeva += dio;
  });

  req.on('end', function () {
    const parametri = new url.URLSearchParams(tijeloZahtjeva);
    const sifra = (parametri.get('sifra') || '').trim();
    const kolicinaTekst = (parametri.get('kolicina') || '').trim();

    // Količina mora biti pozitivan cijeli broj
    if (sifra === '' || !/^[1-9][0-9]*$/.test(kolicinaTekst)) {
      posalji(res, 400, 'greska', {
        poruka: 'Polje sifra je obavezno, a kolicina mora biti pozitivan cijeli broj.'
      });
      return;
    }
    const trazena = parseInt(kolicinaTekst, 10);

    fs.readFile(path.join(__dirname, 'katalog.csv'), 'utf-8', function (err, csv) {
      // Greška čitanja datoteke: 500
      if (err) {
        posalji(res, 500, 'greska', { poruka: 'Greška pri čitanju kataloga.' });
        return;
      }

      const redovi = csv.split(/\r?\n/).filter(function (r) { return r.trim() !== ''; });
      const artikli = redovi.slice(1).map(function (r) { return r.split(','); });
      const artikl = artikli.find(function (a) { return (a[0] || '').trim() === sifra; });

      // Nepoznata šifra: 404
      if (!artikl) {
        posalji(res, 404, 'greska', { poruka: 'Nepoznata šifra artikla: ' + sifra });
        return;
      }

      const dostupna = parseInt(artikl[2], 10);
      const moguce = trazena <= dostupna;

      // Artikl pronađen: vraćamo šifru, traženu i dostupnu količinu.
      // Dovoljna količina: 200, nedovoljna količina: 409 (zalihe se NE smanjuju)
      posalji(res, moguce ? 200 : 409, 'provjera', {
        sifra: sifra,
        trazena_kolicina: trazena,
        dostupna_kolicina: dostupna,
        moze_se_izdati: moguce ? 'da' : 'ne'
      });
    });
  });
}).listen(8080);

console.log('Server radi na http://localhost:8080');
