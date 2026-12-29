// Grupe:
// 1 = uvlaka ispred for
// 2 = inicijalizacija, 3 = uslov, 4 = korak (može imati zagrade, npr. i += f(x))
// 5 = tijelo petlje (može imati npr. if blok sa svojim vitičastim zagradama)
const regexFor = /^([ \t]*)for\s*\(([^;]*);([^;]*);((?:[^()]|\([^()]*\))*)\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/gm;

function pretvori(kod) {
  return kod.replace(regexFor, (sve, uvlaka, init, uslov, korak, tijelo) => {
    init = init.trim();
    uslov = uslov.trim() || '1'; // for(;;) postaje while (1)
    korak = korak.trim();

    // uvlaka prve linije tijela, da i korak bude jednako uvučen
    const nadjeno = tijelo.match(/\n([ \t]*)\S/);
    const uvlakaTijela = nadjeno ? nadjeno[1] : uvlaka + '    ';

    let novoTijelo = tijelo.replace(/^[ \t]*\n/, '').trimEnd();
    if (!tijelo.includes('\n')) {
      novoTijelo = uvlakaTijela + novoTijelo.trim();
    }

    const linije = [];
    if (init) linije.push(uvlaka + init + ';');
    linije.push(uvlaka + 'while (' + uslov + ') {');
    if (novoTijelo.trim()) linije.push(novoTijelo);
    if (korak) linije.push(uvlakaTijela + korak + ';');
    linije.push(uvlaka + '}');

    // ako je varijabla deklarisana u for-u (int i=0), ostaje unutar svog bloka
    if (/^(int|char|long|short|unsigned|float|double|size_t)\b/.test(init)) {
      return [uvlaka + '{', ...linije, uvlaka + '}'].join('\n');
    }
    return linije.join('\n');
  });
}

document.getElementById('dugmePretvori').addEventListener('click', () => {
  const kod = document.getElementById('ulaz').value;
  document.getElementById('izlaz').textContent = pretvori(kod);
});
