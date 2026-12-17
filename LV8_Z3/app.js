
const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

// Omogućava čitanje JSON podataka iz AJAX zahtjeva
app.use(express.json());

// Podešavanje sesija
app.use(session({
    secret: "neka_tajna_sifra",
    resave: false,
    saveUninitialized: false
}));

// Podesavanje Pug template engine-a
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Statički fajlovi
app.use(express.static(path.join(__dirname, "public")));

// Dozvoljene kategorije
const kategorije = [
    "Edukacija",
    "Sport",
    "Kultura",
    "Humanitarni rad",
    "Zabava"
];

// GET / - prikazuje stranicu
app.get("/", function(req, res) {
    res.render("nacrt");
});

// GET /nacrt - vraća sačuvani nacrt
app.get("/nacrt", function(req, res) {
    if (!req.session.nacrt) {
        return res.json({
            uspjeh: false,
            poruka: "Nema sačuvanog nacrta."
        });
    }

    res.json({
        uspjeh: true,
        nacrt: req.session.nacrt
    });
});

// POST /nacrt - čuvanje ili brisanje nacrta
app.post("/nacrt", function(req, res) {

    // Brisanje nacrta
    if (req.body.akcija === "obrisi") {
        delete req.session.nacrt;

        return res.json({
            uspjeh: true,
            poruka: "Nacrt je uspješno obrisan."
        });
    }

    const { naslov, opis, kategorija } = req.body;

    // Provjera unesenih podataka
    if (!naslov || !opis || !kategorija ||
        typeof naslov !== "string" ||
        typeof opis !== "string" ||
        typeof kategorija !== "string" ||
        naslov.trim() === "" ||
        opis.trim() === "") {

        return res.status(400).json({
            uspjeh: false,
            poruka: "Popunite sva polja!"
        });
    }

    // Provjera kategorije
    if (!kategorije.includes(kategorija)) {
        return res.status(400).json({
            uspjeh: false,
            poruka: "Odabrana kategorija nije ispravna."
        });
    }

    // Čuvanje nacrta u sesiji
    req.session.nacrt = {
        naslov: naslov.trim(),
        opis: opis.trim(),
        kategorija: kategorija
    };

    res.json({
        uspjeh: true,
        poruka: "Nacrt je uspješno sačuvan!"
    });
});

// Pokretanje servera
app.listen(3000, function() {
    console.log("Server pokrenut na http://localhost:3000");
});
