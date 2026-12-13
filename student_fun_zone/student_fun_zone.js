document.addEventListener("DOMContentLoaded", function () {
    const alati = {
        bingo: {
            naslov: "Student Fun Zone Zanimacija 1 - Bingo",
            putanja: "bingo/bingo.html",
            podrazumijevanaVisina: 880
        },
        quiz: {
            naslov: "Student Fun Zone Zanimacija 2 - Kviz",
            putanja: "quiz/quiz.html",
            podrazumijevanaVisina: 960
        },
        whiteboard: {
            naslov: "Student Fun Zone Zanimacija 3 - Whiteboard",	
            putanja: "white_board/white_board.html",
            podrazumijevanaVisina: 780
        },
        visionboard: {
            naslov: "Student Fun Zone Zanimacija 4 - Vision Board",
            putanja: "vision_board/vision_board.html",
            podrazumijevanaVisina: 840
        },
        kanban: {
            naslov: "Student Fun Zone Zanimacija 5 - Kanban Board",
            putanja: "kanban_board/kanban_board.html",
            podrazumijevanaVisina: 820
        },
        akvarijum: {
            naslov: "Student Fun Zone Zanimacija 6 - Akvarijum",
            putanja: "akvarijum/akvarijum.html",
            podrazumijevanaVisina: 860
        }
    };

    const naslovEl = document.getElementById("fun-zone-naslov");
    const uvodniBlok = document.getElementById("fun-zone-uvod");
    const radniBlok = document.getElementById("fun-zone-radni-prostor");
    const okvirIframe = document.getElementById("alat-okvir");
    const porukaIzrada = document.getElementById("alat-u-izradi");
    const stavkeMenija = document.querySelectorAll(".padajuci-lista a[data-alat]");
    let aktivnaPodrazumijevanaVisina = 800;

    function prilagodiVisinuOkvira() {
        try {
            if (!okvirIframe || !okvirIframe.contentWindow || !okvirIframe.contentWindow.document) return;
            const doc = okvirIframe.contentWindow.document;
            const visina = Math.max(
                doc.body ? doc.body.scrollHeight : 0,
                doc.documentElement ? doc.documentElement.scrollHeight : 0
            );
            if (visina > 100) {
                okvirIframe.style.height = (visina + 24) + "px";
            }
        } catch (e) {
            okvirIframe.style.height = aktivnaPodrazumijevanaVisina + "px";
        }
    }

    window.addEventListener("message", function (event) {
        if (event.data && event.data.tip === "visinaAlata" && typeof event.data.visina === "number") {
            okvirIframe.style.height = (event.data.visina + 24) + "px";
        }
    });

    if (okvirIframe) {
        okvirIframe.addEventListener("load", function () {
            prilagodiVisinuOkvira();
            setTimeout(prilagodiVisinuOkvira, 250);
        });
    }

    function oznaciAktivno(kljuc) {
        stavkeMenija.forEach(function (link) {
            if (link.getAttribute("data-alat") === kljuc) {
                link.classList.add("aktivna-stavka");
            } else {
                link.classList.remove("aktivna-stavka");
            }
        });
    }

    function prikaziAlat(kljuc, azurirajUrl) {
        const odabrani = alati[kljuc];

        if (!odabrani) {
            naslovEl.textContent = "Student Fun Zone";
            uvodniBlok.style.display = "block";
            radniBlok.style.display = "none";
            porukaIzrada.style.display = "none";
            okvirIframe.src = "about:blank";
            oznaciAktivno("pocetna");

            if (azurirajUrl) {
                window.history.pushState({}, "", "student_fun_zone.html");
            }
            return;
        }

        naslovEl.textContent = odabrani.naslov;
        uvodniBlok.style.display = "none";
        oznaciAktivno(kljuc);

        if (odabrani.putanja) {
            porukaIzrada.style.display = "none";
            radniBlok.style.display = "block";
            aktivnaPodrazumijevanaVisina = odabrani.podrazumijevanaVisina || 800;
            okvirIframe.style.height = aktivnaPodrazumijevanaVisina + "px";
            okvirIframe.src = odabrani.putanja;
        } else {
            radniBlok.style.display = "none";
            okvirIframe.src = "about:blank";
            porukaIzrada.style.display = "block";
        }

        if (azurirajUrl) {
            window.history.pushState({}, "", "student_fun_zone.html?alat=" + encodeURIComponent(kljuc));
        }
    }

    stavkeMenija.forEach(function (link) {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const kljuc = link.getAttribute("data-alat");
            const padajuci = link.closest(".meni-padajuci");
            if (padajuci) {
                padajuci.classList.remove("otvoren");
            }
            prikaziAlat(kljuc === "pocetna" ? "" : kljuc, true);
        });
    });

    window.addEventListener("popstate", function () {
        const parametri = new URLSearchParams(window.location.search);
        const alatIzUrl = parametri.get("alat") || "";
        prikaziAlat(alatIzUrl, false);
    });

    const pocetniParametri = new URLSearchParams(window.location.search);
    const pocetniAlat = pocetniParametri.get("alat") || "";
    prikaziAlat(pocetniAlat, false);
});