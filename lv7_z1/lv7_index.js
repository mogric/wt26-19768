const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Omogućava čitanje podataka poslanih iz HTML forme
app.use(express.urlencoded({ extended: true }));

// GET ruta /unos koja korisniku vraća HTML formu
app.get('/unos', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});

// POST ruta / koja upisuje podatke u imenik.txt i vraća HTML tabelu svih zapisa
app.post('/', function (req, res) {
    let tijelo = req.body;
    let novaLinija =
        tijelo.ime + ',' +
        tijelo.prezime + ',' +
        tijelo.adresa + ',' +
        tijelo.broj_telefona;

    fs.appendFile('imenik.txt', novaLinija + '\r\n', function (err) {
        if (err) {
            res.status(500).send('Upis nije uspio.');
            return;
        }

        // Čitanje svih zapisa iz imenik.txt kako bi se formirala HTML tabela
        fs.readFile('imenik.txt', 'utf8', function (errRead, data) {
            if (errRead) {
                res.status(500).send('Greška pri čitanju imenika.');
                return;
            }

            // Razdvajanje sadržaja po redovima i filtriranje praznih linija
            const linije = data.split(/\r?\n/).filter(linija => linija.trim() !== '');

            let htmlTabela = `
                <!DOCTYPE html>
                <html lang="bs">
                <head>
                    <meta charset="UTF-8">
                    <title>Imenik</title>
                </head>
                <body>
                    <h2>Lista svih zapisa u imeniku</h2>
                    <table border="1" cellpadding="8" cellspacing="0">
                        <thead>
                            <tr>
                                <th>Ime</th>
                                <th>Prezime</th>
                                <th>Adresa</th>
                                <th>Broj telefona</th>
                            </tr>
                        </thead>
                        <tbody>
            `;

            linije.forEach(linija => {
                const [ime, prezime, adresa, brojTelefona] = linija.split(',');
                htmlTabela += `
                    <tr>
                        <td>${ime || ''}</td>
                        <td>${prezime || ''}</td>
                        <td>${adresa || ''}</td>
                        <td>${brojTelefona || ''}</td>
                    </tr>
                `;
            });

            htmlTabela += `
                        </tbody>
                    </table>
                    <br>
                    <a href="/unos">Dodaj novi unos</a>
                </body>
                </html>
            `;

            res.send(htmlTabela);
        });
    });
});

app.listen(8080, () => {
    console.log('Server pokrenut na http://localhost:8080/unos');
});