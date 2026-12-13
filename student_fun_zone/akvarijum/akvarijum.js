document.addEventListener("DOMContentLoaded", function () {
    const firebaseConfig = {
        apiKey: "AIzaSyBqUJGoTzXiWGFiFZSqsVVDkhJavmDHwa8",
        authDomain: "wp-projekat1.firebaseapp.com",
        databaseURL: "https://wp-projekat1-default-rtdb.europe-west1.firebasedatabase.app",
        projectId: "wp-projekat1",
        storageBucket: "wp-projekat1.firebasestorage.app",
        messagingSenderId: "437006322908",
        appId: "1:437006322908:web:cd1c8ec1fbb41fcbb7f819"
    };

    if (typeof firebase !== "undefined") {
        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }
    }
    const db = typeof firebase !== "undefined" ? firebase.database() : null;

    function javiVisinuRoditelju() {
        const aplikacija = document.querySelector(".akvarijum-aplikacija");
        if (aplikacija) {
            window.parent.postMessage({ tip: "visinaAlata", visina: aplikacija.offsetHeight + 10 }, "*");
        }
    }

    javiVisinuRoditelju();
    setTimeout(javiVisinuRoditelju, 300);

    function dajIzvorSlike(nazivFajla) {
        if (typeof SLIKE_DATA !== "undefined" && SLIKE_DATA[nazivFajla]) {
            return SLIKE_DATA[nazivFajla];
        }
        return nazivFajla;
    }

    const katalogRiba = {
        zlatna_ribica: { naziv: "Zlatna ribica", slika: "zlatna_ribica.png", zona: "povrsina", izvorniSmjer: -1 },
        flying_fish: { naziv: "Leteća riba", slika: "flying_fish.png", zona: "povrsina", izvorniSmjer: 1 },
        jellyfish: { naziv: "Meduza", slika: "jellyfish.png", zona: "povrsina", izvorniSmjer: 1 },
        salmon: { naziv: "Losos", slika: "salmon.png", zona: "sredina", izvorniSmjer: -1 },
        yellowfin_tuna: { naziv: "Žutoperajna tuna", slika: "yellowfin_tuna.png", zona: "sredina", izvorniSmjer: -1 },
        sailfish: { naziv: "Sabljarka", slika: "sailfish.png", zona: "sredina", izvorniSmjer: -1 },
        blowfish: { naziv: "Riba napuhača", slika: "blowfish.png", zona: "sredina", izvorniSmjer: -1 },
        turtle: { naziv: "Morska kornjača", slika: "turtle.png", zona: "sredina", izvorniSmjer: 1 },
        shark: { naziv: "Ajkula", slika: "shark.png", zona: "dno", izvorniSmjer: -1 },
        sea_snake: { naziv: "Morska zmija", slika: "sea_snake.png", zona: "dno", izvorniSmjer: -1 }
    };

    const katalogUkrasa = {
        coral: { naziv: "Koralj", slika: "coral.png" },
        sea_shell: { naziv: "Morska školjka", slika: "sea_shell.png" },
        seagrass_underwater_plants_rocks: { naziv: "Morska trava i kamenje", slika: "seagrass_underwater_plants_rocks.png" }
    };

    const akvarijumEl = document.getElementById("akvarijum");
    const elementiSloj = document.getElementById("elementiSloj");
    const mjehuriciSloj = document.getElementById("mjehuriciSloj");
    const hranaSloj = document.getElementById("hranaSloj");
    const zamucenjeSloj = document.getElementById("zamucenjeSloj");
    const zoneSloj = document.getElementById("zoneSloj");

    const popupPoruka = document.getElementById("popupPoruka");
    const popupTekst = document.getElementById("popupTekst");
    const popupZatvori = document.getElementById("popupZatvori");

    const izborRibe = document.getElementById("izborRibe");
    const izborUkrasa = document.getElementById("izborUkrasa");
    const bojaVode = document.getElementById("bojaVode");
    const btnZone = document.getElementById("btnZone");

    const barHrana = document.getElementById("barHrana");
    const tekstHrana = document.getElementById("tekstHrana");
    const barFilter = document.getElementById("barFilter");
    const tekstFilter = document.getElementById("tekstFilter");

    const mailModal = document.getElementById("mailModal");
    const emailPrimalac = document.getElementById("emailPrimalac");

    let elementi = [];
    let sitost = 100;
    let cistocaFiltera = 100;
    let brojacId = 1;
    let zoneUkljucene = false;
    let popupTimer = null;
    let upozorenoHrana = false;
    let upozorenoFilter = false;

    function prikaziPopup(tekst, upozorenje) {
        popupTekst.textContent = tekst;
        popupPoruka.classList.remove("upozorenje");
        if (upozorenje) {
            popupPoruka.classList.add("upozorenje");
        }
        popupPoruka.classList.add("prikazan");

        if (popupTimer) {
            clearTimeout(popupTimer);
        }
        popupTimer = setTimeout(function () {
            popupPoruka.classList.remove("prikazan");
        }, 3000);
    }

    popupZatvori.addEventListener("click", function () {
        popupPoruka.classList.remove("prikazan");
    });

    function pocetniYZaZonu(zona) {
        if (zona === "povrsina") return 20 + Math.floor(Math.random() * 80);
        if (zona === "sredina") return 160 + Math.floor(Math.random() * 105);
        return 305 + Math.floor(Math.random() * 55);
    }

    function odrediZonuPoY(y) {
        if (y < 140) return "povrsina";
        if (y < 280) return "sredina";
        return "dno";
    }

    function nazivZone(zona) {
        if (zona === "povrsina") return "Površina";
        if (zona === "sredina") return "Sredina";
        return "Dno";
    }

    function dajIzvorniSmjer(stavka) {
        if (typeof stavka.izvorniSmjer === "number") {
            return stavka.izvorniSmjer;
        }
        if (stavka.vrsta && katalogRiba[stavka.vrsta]) {
            return katalogRiba[stavka.vrsta].izvorniSmjer;
        }
        return 1;
    }

    function sacuvajLokalno() {
        const podaci = {
            boja: bojaVode.value,
            elementi: elementi
        };
        localStorage.setItem("ipi_akvarijum_podaci", JSON.stringify(podaci));
    }

    function kreirajElementUDOM(stavka) {
        const div = document.createElement("div");
        div.className = "akvarijum-element " + (stavka.tip === "riba" ? "riba-stavka" : "ukras-stavka");
        div.dataset.id = stavka.id;
        div.style.left = stavka.x + "px";
        div.style.top = stavka.y + "px";

        const img = document.createElement("img");
        img.src = dajIzvorSlike(stavka.slika);
        img.alt = stavka.naziv;
        if (stavka.tip === "riba") {
            const faktorOkreta = stavka.smjer * dajIzvorniSmjer(stavka);
            img.style.transform = faktorOkreta === -1 ? "scaleX(-1)" : "scaleX(1)";
        }

        div.appendChild(img);
        elementiSloj.appendChild(div);
        omoguciPrevlačenje(div, stavka);
    }

    function omoguciPrevlačenje(div, stavka) {
        let povlacenje = false;
        let pomakX = 0;
        let pomakY = 0;

        div.addEventListener("mousedown", function (e) {
            if (e.button !== 0) return;
            povlacenje = true;
            stavka.pauzirano = true;
            const rect = div.getBoundingClientRect();
            pomakX = e.clientX - rect.left;
            pomakY = e.clientY - rect.top;
        });

        document.addEventListener("mousemove", function (e) {
            if (!povlacenje) return;
            const akvRect = akvarijumEl.getBoundingClientRect();
            let noviX = e.clientX - akvRect.left - pomakX;
            let noviY = e.clientY - akvRect.top - pomakY;

            const maxX = akvarijumEl.clientWidth - div.offsetWidth;
            const maxY = akvarijumEl.clientHeight - div.offsetHeight - 10;

            noviX = Math.max(0, Math.min(noviX, maxX));
            noviY = Math.max(0, Math.min(noviY, maxY));

            stavka.x = noviX;
            stavka.y = noviY;
            div.style.left = noviX + "px";
            div.style.top = noviY + "px";
        });

        document.addEventListener("mouseup", function () {
            if (!povlacenje) return;
            povlacenje = false;
            stavka.pauzirano = false;

            if (stavka.tip === "riba") {
                const trenutnaZona = odrediZonuPoY(stavka.y);
                if (trenutnaZona === stavka.zona) {
                    prikaziPopup(stavka.naziv + " je u svojoj prirodnoj zoni (" + nazivZone(stavka.zona) + ").", false);
                } else {
                    prikaziPopup(stavka.naziv + " pripada zoni: " + nazivZone(stavka.zona) + " (trenutno: " + nazivZone(trenutnaZona) + ").", true);
                }
            }
            sacuvajLokalno();
        });

        div.addEventListener("dblclick", function () {
            obrisiElement(stavka.id);
        });

        div.addEventListener("contextmenu", function (e) {
            e.preventDefault();
            obrisiElement(stavka.id);
        });
    }

    function obrisiElement(id) {
        elementi = elementi.filter(function (el) {
            return el.id !== id;
        });
        const domEl = elementiSloj.querySelector('[data-id="' + id + '"]');
        if (domEl) {
            domEl.remove();
        }
        sacuvajLokalno();
        prikaziPopup("Element je uklonjen iz akvarijuma.", false);
    }

    izborRibe.addEventListener("change", function () {
        const kljuc = izborRibe.value;
        if (!kljuc || !katalogRiba[kljuc]) return;

        const podaci = katalogRiba[kljuc];
        const novaRiba = {
            id: brojacId++,
            tip: "riba",
            vrsta: kljuc,
            naziv: podaci.naziv,
            slika: podaci.slika,
            zona: podaci.zona,
            izvorniSmjer: podaci.izvorniSmjer,
            x: 40 + Math.floor(Math.random() * Math.max(120, akvarijumEl.clientWidth - 180)),
            y: pocetniYZaZonu(podaci.zona),
            smjer: Math.random() > 0.5 ? 1 : -1,
            brzina: 1.1 + Math.random() * 1.1,
            pauzirano: false
        };

        elementi.push(novaRiba);
        kreirajElementUDOM(novaRiba);
        sacuvajLokalno();
        prikaziPopup("Dodana riba: " + podaci.naziv + " (zona: " + nazivZone(podaci.zona) + ").", false);
        izborRibe.value = "";
    });

    izborUkrasa.addEventListener("change", function () {
        const kljuc = izborUkrasa.value;
        if (!kljuc || !katalogUkrasa[kljuc]) return;

        const podaci = katalogUkrasa[kljuc];
        const noviUkras = {
            id: brojacId++,
            tip: "ukras",
            vrsta: kljuc,
            naziv: podaci.naziv,
            slika: podaci.slika,
            x: 30 + Math.floor(Math.random() * Math.max(120, akvarijumEl.clientWidth - 160)),
            y: 340
        };

        elementi.push(noviUkras);
        kreirajElementUDOM(noviUkras);
        sacuvajLokalno();
        prikaziPopup("Dodan ukras: " + podaci.naziv + ".", false);
        izborUkrasa.value = "";
    });

    bojaVode.addEventListener("change", function () {
        akvarijumEl.className = "akvarijum-staklo " + bojaVode.value;
        sacuvajLokalno();
        prikaziPopup("Boja akvarija: " + bojaVode.options[bojaVode.selectedIndex].text.replace("Boja: ", ""), false);
    });

    btnZone.addEventListener("click", function () {
        zoneUkljucene = !zoneUkljucene;
        if (zoneUkljucene) {
            zoneSloj.classList.add("vidljivo");
            btnZone.textContent = "Zone dubine: ON";
            prikaziPopup("Prikazane zone staništa (Površina, Sredina, Dno).", false);
        } else {
            zoneSloj.classList.remove("vidljivo");
            btnZone.textContent = "Zone dubine: OFF";
            prikaziPopup("Skrivene zone staništa.", false);
        }
    });

    function azurirajTrake() {
        barHrana.style.width = sitost + "%";
        tekstHrana.textContent = sitost + "%";

        barFilter.style.width = cistocaFiltera + "%";
        tekstFilter.textContent = cistocaFiltera + "%";

        const zamucenost = ((100 - cistocaFiltera) / 100) * 0.35;
        zamucenjeSloj.style.backgroundColor = "rgba(101, 130, 50, " + zamucenost.toFixed(2) + ")";
    }

    function pustiMjehurice(kolicina) {
        for (let i = 0; i < kolicina; i++) {
            setTimeout(function () {
                const m = document.createElement("div");
                m.className = "mjehuric";
                const velicina = 6 + Math.floor(Math.random() * 10);
                m.style.width = velicina + "px";
                m.style.height = velicina + "px";
                m.style.left = (20 + Math.floor(Math.random() * (akvarijumEl.clientWidth - 40))) + "px";
                mjehuriciSloj.appendChild(m);
                setTimeout(function () {
                    m.remove();
                }, 4000);
            }, i * 160);
        }
    }

    document.getElementById("btnNahrani").addEventListener("click", function () {
        sitost = 100;
        upozorenoHrana = false;
        azurirajTrake();
        prikaziPopup("Ribe su nahranjene! Sitost je na 100%.", false);

        const bojeHrane = ["#f97316", "#dc2626", "#eab308", "#16a34a", "#92400e"];
        const obliciHrane = ["hrana-granula", "hrana-pahuljica", "hrana-listic"];

        for (let i = 0; i < 18; i++) {
            const mrvica = document.createElement("div");
            const oblik = obliciHrane[i % obliciHrane.length];
            const boja = bojeHrane[Math.floor(Math.random() * bojeHrane.length)];
            mrvica.className = "mrvica-hrane " + oblik;
            mrvica.style.backgroundColor = boja;
            mrvica.style.left = (30 + Math.floor(Math.random() * (akvarijumEl.clientWidth - 60))) + "px";
            mrvica.style.animationDelay = (Math.random() * 0.6) + "s";
            hranaSloj.appendChild(mrvica);
            setTimeout(function () {
                mrvica.remove();
            }, 5800);
        }
    });

    document.getElementById("btnFilter").addEventListener("click", function () {
        cistocaFiltera = 100;
        upozorenoFilter = false;
        azurirajTrake();
        pustiMjehurice(16);
        prikaziPopup("Filter zraka je uključen! Voda je čista i obogaćena kisikom.", false);
    });

    document.getElementById("btnIsprazni").addEventListener("click", function () {
        elementi = [];
        elementiSloj.innerHTML = "";
        localStorage.removeItem("ipi_akvarijum_podaci");
        prikaziPopup("Akvarijum je ispražnjen.", false);
    });

    setInterval(function () {
        const imaRiba = elementi.some(function (el) {
            return el.tip === "riba";
        });
        if (!imaRiba) return;

        if (sitost > 0) {
            sitost = Math.max(0, sitost - 2);
        }
        if (cistocaFiltera > 0) {
            cistocaFiltera = Math.max(0, cistocaFiltera - 1);
        }
        azurirajTrake();

        if (sitost <= 20 && !upozorenoHrana) {
            upozorenoHrana = true;
            prikaziPopup("Upozorenje: Ribe su gladne! Kliknite na 'Nahrani ribe'.", true);
        } else if (cistocaFiltera <= 20 && !upozorenoFilter) {
            upozorenoFilter = true;
            prikaziPopup("Upozorenje: Filter zraka je kritičan! Kliknite na 'Filter zraka'.", true);
        }
    }, 1500);

    setInterval(function () {
        pustiMjehurice(3);
    }, 3500);

    setInterval(function () {
        const sirinaAkvarijuma = akvarijumEl.clientWidth;

        elementi.forEach(function (stavka) {
            if (stavka.tip !== "riba" || stavka.pauzirano) return;

            const domEl = elementiSloj.querySelector('[data-id="' + stavka.id + '"]');
            if (!domEl) return;

            stavka.x += stavka.brzina * stavka.smjer;
            const maxX = sirinaAkvarijuma - domEl.offsetWidth;

            if (stavka.x <= 4) {
                stavka.x = 4;
                stavka.smjer = 1;
            } else if (stavka.x >= maxX) {
                stavka.x = maxX;
                stavka.smjer = -1;
            }

            domEl.style.left = stavka.x + "px";
            const img = domEl.querySelector("img");
            if (img) {
                const faktorOkreta = stavka.smjer * dajIzvorniSmjer(stavka);
                img.style.transform = faktorOkreta === -1 ? "scaleX(-1)" : "scaleX(1)";
            }
        });
    }, 35);

    function slozPlatnoAkvarijuma() {
        const sirina = akvarijumEl.clientWidth;
        const visina = akvarijumEl.clientHeight;
        const platno = document.createElement("canvas");
        platno.width = sirina;
        platno.height = visina;
        const ctx = platno.getContext("2d");

        const bojePozadine = {
            "voda-svijetloplava": ["#bae6fd", "#38bdf8", "#0284c7"],
            "voda-tamnoplava": ["#1e3a8a", "#0b2545", "#061529"],
            "voda-zelena": ["#a7f3d0", "#10b981", "#047857"],
            "voda-zuckasta": ["#fef9c3", "#fde047", "#ca8a04"],
            "voda-nocna": ["#1e293b", "#0f172a", "#020617"]
        };

        const paleta = bojePozadine[bojaVode.value] || bojePozadine["voda-svijetloplava"];
        const grad = ctx.createLinearGradient(0, 0, 0, visina);
        grad.addColorStop(0, paleta[0]);
        grad.addColorStop(0.55, paleta[1]);
        grad.addColorStop(1, paleta[2]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, sirina, visina);

        if (zoneUkljucene) {
            const visinaZona = visina - 60;
            const trecina = visinaZona / 3;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
            ctx.setLineDash([6, 6]);
            ctx.beginPath();
            ctx.moveTo(0, trecina);
            ctx.lineTo(sirina, trecina);
            ctx.moveTo(0, trecina * 2);
            ctx.lineTo(sirina, trecina * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        const domElementi = elementiSloj.querySelectorAll(".akvarijum-element");
        domElementi.forEach(function (domEl) {
            const img = domEl.querySelector("img");
            if (!img || !img.complete || img.naturalWidth === 0) return;

            const x = parseFloat(domEl.style.left) || 0;
            const y = parseFloat(domEl.style.top) || 0;
            const w = domEl.offsetWidth || 82;
            const h = domEl.offsetHeight || 60;
            const okrenuto = img.style.transform === "scaleX(-1)";

            ctx.save();
            if (okrenuto) {
                ctx.translate(x + w, y);
                ctx.scale(-1, 1);
                ctx.drawImage(img, 0, 0, w, h);
            } else {
                ctx.drawImage(img, x, y, w, h);
            }
            ctx.restore();
        });

        const pijesakGrad = ctx.createLinearGradient(0, visina - 60, 0, visina);
        pijesakGrad.addColorStop(0, "#f3d59b");
        pijesakGrad.addColorStop(1, "#c2974d");
        ctx.fillStyle = pijesakGrad;
        ctx.fillRect(0, visina - 60, sirina, 60);
        ctx.fillStyle = "#c69c53";
        ctx.fillRect(0, visina - 60, sirina, 4);

        return platno;
    }

    function preuzmiIzvoz(format) {
        try {
            const platno = slozPlatnoAkvarijuma();
            const dataUrl = platno.toDataURL("image/png");
            if (format === "png") {
                const link = document.createElement("a");
                link.download = "ipi-akvarijum.png";
                link.href = dataUrl;
                document.body.appendChild(link);
                link.click();
                link.remove();
                prikaziPopup("Slika akvarijuma je sačuvana kao PNG.", false);
            } else {
                if (!window.jspdf || !window.jspdf.jsPDF) {
                    prikaziPopup("PDF biblioteka nije učitana. Provjerite internet vezu.", true);
                    return;
                }
                const jsPDF = window.jspdf.jsPDF;
                const pdf = new jsPDF("landscape", "px", [platno.width, platno.height]);
                pdf.addImage(dataUrl, "PNG", 0, 0, platno.width, platno.height);
                pdf.save("ipi-akvarijum.pdf");
                prikaziPopup("Akvarijum je snimljen kao PDF dokument.", false);
            }
        } catch (e) {
            prikaziPopup("Greška pri izvozu: " + e.message, true);
        }
    }

    document.getElementById("btnPng").addEventListener("click", function () {
        preuzmiIzvoz("png");
    });

    document.getElementById("btnPdf").addEventListener("click", function () {
        preuzmiIzvoz("pdf");
    });

    document.getElementById("btnMail").addEventListener("click", function () {
        emailPrimalac.value = "";
        mailModal.classList.add("otvoren");
    });

    document.getElementById("btnPonistiMail").addEventListener("click", function () {
        mailModal.classList.remove("otvoren");
    });

    document.getElementById("btnPotvrdiMail").addEventListener("click", function () {
        const adresa = emailPrimalac.value.trim();
        if (!adresa || adresa.indexOf("@") === -1) {
            prikaziPopup("Molimo unesite ispravnu e-mail adresu.", true);
            return;
        }

        const popis = elementi.length
            ? elementi.map(function (el) { return "- " + el.naziv; }).join("\n")
            : "Akvarijum je trenutno prazan.";

        const predmet = encodeURIComponent("Moj IPI Akvarijum - Student Fun Zone");
        const tijelo = encodeURIComponent(
            "Pozdrav,\n\nŠaljem pregled mog akvarijuma kreiranog u aplikaciji Student Fun Zone (IPI Akademija Tuzla):\n\n" +
            bojaVode.options[bojaVode.selectedIndex].text + "\n" +
            "Elementi u akvarijumu:\n" + popis + "\n\nLijep pozdrav!"
        );

        mailModal.classList.remove("otvoren");
        window.location.href = "mailto:" + encodeURIComponent(adresa) + "?subject=" + predmet + "&body=" + tijelo;
        prikaziPopup("Otvara se e-mail klijent za slanje poruke...", false);
    });

    document.getElementById("btnBaza").addEventListener("click", function () {
        if (!db) {
            prikaziPopup("Firebase baza nije dostupna.", true);
            return;
        }
        const zapis = {
            boja: bojaVode.value,
            sitost: sitost,
            cistocaFiltera: cistocaFiltera,
            elementi: elementi,
            vrijeme: new Date().toISOString()
        };

        db.ref("akvarijum/zadnji").set(zapis)
            .then(function () {
                sacuvajLokalno();
                prikaziPopup("Akvarijum je uspješno sačuvan u Firebase bazu podataka!", false);
            })
            .catch(function (greska) {
                prikaziPopup("Greška pri čuvanju u bazu: " + greska.message, true);
            });
    });

    document.getElementById("btnUcitajBazu").addEventListener("click", function () {
        if (!db) {
            prikaziPopup("Firebase baza nije dostupna.", true);
            return;
        }
        db.ref("akvarijum/zadnji").once("value")
            .then(function (snapshot) {
                const podaci = snapshot.val();
                if (!podaci) {
                    prikaziPopup("U Firebase bazi još nema sačuvanog akvarijuma.", true);
                    return;
                }
                ucitajStanjeAkvarijuma(podaci);
                prikaziPopup("Akvarijum je učitan iz Firebase baze podataka!", false);
            })
            .catch(function (greska) {
                prikaziPopup("Greška pri učitavanju iz baze: " + greska.message, true);
            });
    });

    function ucitajStanjeAkvarijuma(podaci) {
        elementiSloj.innerHTML = "";
        elementi = Array.isArray(podaci.elementi) ? podaci.elementi : [];
        if (podaci.boja) {
            bojaVode.value = podaci.boja;
            akvarijumEl.className = "akvarijum-staklo " + podaci.boja;
        }
        elementi.forEach(function (el) {
            if (el.id >= brojacId) {
                brojacId = el.id + 1;
            }
            kreirajElementUDOM(el);
        });
    }

    const sacuvano = localStorage.getItem("ipi_akvarijum_podaci");
    if (sacuvano) {
        try {
            ucitajStanjeAkvarijuma(JSON.parse(sacuvano));
        } catch (e) {
            localStorage.removeItem("ipi_akvarijum_podaci");
        }
    }
});