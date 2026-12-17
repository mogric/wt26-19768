
let naslov, opis, kategorija, poruka;

window.onload = function() {

    naslov = document.getElementById("naslov");
    opis = document.getElementById("opis");
    kategorija = document.getElementById("kategorija");
    poruka = document.getElementById("poruka");

    const sacuvaj = document.getElementById("sacuvaj");
    const obrisi = document.getElementById("obrisi");

    // Automatsko učitavanje nacrta
    ucitajNacrt();

    // Čuvanje nacrta
    sacuvaj.addEventListener("click", function() {

        const podaci = {
            naslov: naslov.value,
            opis: opis.value,
            kategorija: kategorija.value
        };

        posaljiZahtjev(podaci, function(rezultat) {

            poruka.textContent = rezultat.poruka;

        });
    });

    // Brisanje nacrta
    obrisi.addEventListener("click", function() {

        posaljiZahtjev(
            { akcija: "obrisi" },
            function(rezultat) {

                if (rezultat.uspjeh) {
                    naslov.value = "";
                    opis.value = "";
                    kategorija.value = "";
                }

                poruka.textContent = rezultat.poruka;
            }
        );
    });
};


// Funkcija za učitavanje nacrta
function ucitajNacrt() {

    const ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {

        if (ajax.readyState === 4) {

            if (ajax.status === 200) {

                const rezultat = JSON.parse(ajax.responseText);

                if (rezultat.uspjeh) {

                    naslov.value = rezultat.nacrt.naslov;
                    opis.value = rezultat.nacrt.opis;
                    kategorija.value = rezultat.nacrt.kategorija;

                    poruka.textContent = "Učitani su prethodno sačuvani podaci.";

                } else {

                    poruka.textContent = rezultat.poruka;
                }
            }
        }
    };

    ajax.open("GET", "/nacrt", true);
    ajax.send();
}


// Funkcija za slanje podataka serveru
function posaljiZahtjev(podaci, callback) {

    const ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {

        if (ajax.readyState === 4) {

            try {

                const rezultat = JSON.parse(ajax.responseText);

                poruka.textContent = rezultat.poruka;

                if (callback) {
                    callback(rezultat);
                }

            } catch (e) {

                poruka.textContent = "Greška pri komunikaciji sa serverom.";
            }
        }
    };

    ajax.open("POST", "/nacrt", true);

    ajax.setRequestHeader(
        "Content-Type",
        "application/json"
    );

    ajax.send(JSON.stringify(podaci));
}
