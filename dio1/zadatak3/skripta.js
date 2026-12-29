// Cijeli unos mora biti vrijeme: sati 00-23, minute 00-59
const regexCijeliUnos = /^([01]\d|2[0-3]):[0-5]\d$/;

// Traži vremena unutar teksta: ispred i iza mora biti razmak ili početak/kraj teksta
const regexUTekstu = /(?<!\S)([01]\d|2[0-3]):[0-5]\d(?!\S)/g;

document.getElementById('dugmeProvjeri').addEventListener('click', () => {
  const unos = document.getElementById('pocetak').value;
  document.getElementById('rezultatPocetak').textContent =
    regexCijeliUnos.test(unos) ? 'Ispravno vrijeme' : 'Neispravno vrijeme';
});

document.getElementById('dugmeNadji').addEventListener('click', () => {
  const tekst = document.getElementById('recenica').value;
  // match vraća null ako nema nijednog poklapanja
  const vremena = tekst.match(regexUTekstu) || [];

  const lista = document.getElementById('vremena');
  lista.textContent = '';
  const zaPrikaz = vremena.length > 0 ? vremena : ['Nema pronađenih vremena.'];

  zaPrikaz.forEach((vrijeme) => {
    const stavka = document.createElement('li');
    stavka.textContent = vrijeme;
    lista.appendChild(stavka);
  });
});
