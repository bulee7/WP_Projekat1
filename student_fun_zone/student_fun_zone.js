document.addEventListener("DOMContentLoaded", function () {
    const alati = {
        bingo: {
            naslov: "Student Fun Zone - Bingo",
            putanja: "bingo/bingo.html"
        },
        quiz: {
            naslov: "Student Fun Zone - Kviz",
            putanja: "quiz/quiz.html"
        },
        whiteboard: {
            naslov: "Student Fun Zone - Whiteboard",
            putanja: "white_board/white_board.html"
        },
        visionboard: {
            naslov: "Student Fun Zone - Vision Board",
            putanja: "vision_board/vision_board.html"
        },
        kanban: {
            naslov: "Student Fun Zone - Kanban Board",
            putanja: "kanban_board/kanban_board.html"
        },
        akvarijum: {
            naslov: "Student Fun Zone - Akvarijum",
            putanja: ""
        }
    };

    const naslovEl = document.getElementById("fun-zone-naslov");
    const uvodniBlok = document.getElementById("fun-zone-uvod");
    const radniBlok = document.getElementById("fun-zone-radni-prostor");
    const okvirIframe = document.getElementById("alat-okvir");
    const porukaIzrada = document.getElementById("alat-u-izradi");
    const tabovi = document.querySelectorAll(".alat-tab");
    const stavkeMenija = document.querySelectorAll(".padajuci-lista a[data-alat]");

    function prilagodiVisinuOkvira() {
        try {
            if (!okvirIframe || !okvirIframe.contentWindow || !okvirIframe.contentWindow.document) return;
            const doc = okvirIframe.contentWindow.document;
            const visina = Math.max(
                doc.body ? doc.body.scrollHeight : 0,
                doc.documentElement ? doc.documentElement.scrollHeight : 0,
                680
            );
            okvirIframe.style.height = (visina + 30) + "px";
        } catch (e) {
            okvirIframe.style.height = "760px";
        }
    }

    if (okvirIframe) {
        okvirIframe.addEventListener("load", function () {
            prilagodiVisinuOkvira();
            setTimeout(prilagodiVisinuOkvira, 250);
        });
    }

    function oznaciAktivno(kljuc) {
        tabovi.forEach(function (tab) {
            if (tab.getAttribute("data-alat") === kljuc) {
                tab.classList.add("aktivan");
            } else {
                tab.classList.remove("aktivan");
            }
        });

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
            okvirIframe.style.height = "680px";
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

    tabovi.forEach(function (tab) {
        tab.addEventListener("click", function () {
            const kljuc = tab.getAttribute("data-alat");
            prikaziAlat(kljuc === "pocetna" ? "" : kljuc, true);
        });
    });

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