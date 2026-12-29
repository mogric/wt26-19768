// Grupe: $1 = tri velika slova, $2 = prve dvije cifre, $3 = zadnje dvije cifre
const regexOznaka = /\[([A-Z]{3})-(\d{2})(\d{2})\]/g;

function maskiraj(tekst, samoPrveDvije) {
  const zamjena = samoPrveDvije ? '[$1-**$3]' : '[$1-****]';
  return tekst.replace(regexOznaka, zamjena);
}

function prikazi(samoPrveDvije) {
  const tekst = document.getElementById('biljeska').value;
  document.getElementById('rezultat').textContent = maskiraj(tekst, samoPrveDvije);
}

document.getElementById('maskirajSve').addEventListener('click', () => prikazi(false));
document.getElementById('maskirajPrveDvije').addEventListener('click', () => prikazi(true));
