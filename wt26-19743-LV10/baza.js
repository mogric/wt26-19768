// Pravi bazu i tabele i puni ih testnim podacima (briše stare podatke u tim tabelama)
const mysql = require('mysql2/promise');
const config = require('./config');
const { sequelize, Artikal, Prijava } = require('./modeli');

async function pripremi() {
  const veza = await mysql.createConnection({
    host: config.host, user: config.user, password: config.password
  });
  await veza.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\` CHARACTER SET utf8mb4`);
  await veza.end();

  await sequelize.sync({ force: true });

  await Artikal.bulkCreate([
    { naziv: 'Sveska', kolicina: 50 },
    { naziv: 'Olovka', kolicina: 120 },
    { naziv: 'Ruksak', kolicina: 8 },
    { naziv: 'Kalkulator', kolicina: 0 }
  ], { validate: true });

  await Prijava.bulkCreate([
    { naziv: 'Kvar projektora', kontakt: 'amar@example.com', internaNapomena: 'Provjeriti garanciju' },
    { naziv: 'Spor internet', kontakt: 'lejla@example.com', internaNapomena: 'Korisnik zvao dva puta' },
    { naziv: 'Pokvarena stolica', kontakt: 'tarik@example.com', internaNapomena: 'Nabaviti novu' }
  ]);

  console.log('Baza je spremna.');
}

pripremi()
  .catch((err) => { console.error(err.message); process.exitCode = 1; })
  .finally(() => sequelize.close());
