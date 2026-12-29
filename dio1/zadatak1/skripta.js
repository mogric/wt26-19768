// a) jedna ili više cifara, donja crta, pa dva ili više bilo kojih znakova
const regexOznaka = /^\d+_.{2,}$/;

// b) dd-mm-yyyy: dan 01-31, mjesec 01-12, godina od četiri cifre
// (ne provjerava koliko dana ima koji mjesec, npr. 31-02-2026 prolazi)
const regexDatum = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

function provjeri(idPolja, idRezultata, regex) {
  const unos = document.getElementById(idPolja).value;
  document.getElementById(idRezultata).textContent =
    regex.test(unos) ? 'Ispravno' : 'Neispravno';
}

document.getElementById('dugmeOznaka').addEventListener('click', () => {
  provjeri('oznaka', 'rezultatOznaka', regexOznaka);
});

document.getElementById('dugmeDatum').addEventListener('click', () => {
  provjeri('datum', 'rezultatDatum', regexDatum);
});
