// a) broj, zatim "_", zatim dva ili više znakova
const regexBroj = /^\d+_.{2,}$/;

// b) datum
const regexDatum = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

function testiraj(naziv, regex, primjeri) {
    console.log(naziv);
    for (const primjer of primjeri) {
        console.log(`  "${primjer}" -> ${regex.test(primjer)}`);
    }
}

testiraj("a) broj_znakovi", regexBroj,
    ["123_ab", "5_abc123", "42_!?", "123_a", "123ab", "_ab", "abc_de"]);

testiraj("b) datum dd-mm-yyyy", regexDatum,
    ["22-12-2026", "01-01-2000", "32-01-2026", "15-13-2026", "1-1-2026", "22/12/2026", "22-12-26"]);