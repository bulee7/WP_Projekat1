const board = document.getElementById("board");
const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const clearBtn = document.getElementById("clearBtn");
const pdfBtn = document.getElementById("pdfBtn");
const pngBtn = document.getElementById("pngBtn");
const mailBtn = document.getElementById("mailBtn");

const mailModal = document.getElementById("mailModal");
const primalacEmail = document.getElementById("primalacEmail");
const mailGreska = document.getElementById("mailGreska");
const posaljiMailBtn = document.getElementById("posaljiMailBtn");
const ponistiMailBtn = document.getElementById("ponistiMailBtn");

const colors = ["color1", "color2", "color3", "color4", "color5", "color6"];

const sampleImages = [
    "slika1.png",
    "slika2.png",
    "slika3.png",
    "slika4.png"
];

const sampleQuotes = [
    "“Svaka dovoljno napredna tehnologija jednaka je magiji.” – Arthur C. Clarke",
    "“Tehnologija je riječ koja opisuje nešto što još ne funkcionira.” – Douglas Adams",
    "“Ne osnivate zajednice. Zajednice već postoje. Pitanje koje treba postaviti je kako im možete pomoći da budu bolje.” – Mark Zuckerberg"
];

const kesiraneSlike = {};

function ucitajKaoDataUrl(putanja) {
    if (typeof UGRAĐENE_SLIKE !== "undefined" && UGRAĐENE_SLIKE[putanja]) {
        kesiraneSlike[putanja] = UGRAĐENE_SLIKE[putanja];
        return Promise.resolve(UGRAĐENE_SLIKE[putanja]);
    }
    return Promise.resolve(null);
}

async function pripremiSveSlike() {
    const svePutanje = ["pluto.png", ...sampleImages];
    for (const p of svePutanje) {
        await ucitajKaoDataUrl(p);
    }
}

function javiVisinu() {
    const okvir = document.getElementById("glavniOkvir");
    if (okvir && window.parent && window.parent !== window) {
        window.parent.postMessage({
            tip: "visinaAlata",
            visina: okvir.offsetHeight + 4
        }, "*");
    }
}

function sacuvajStanjePloce() {
    const items = [];
    document.querySelectorAll("#board > div").forEach((el) => {
        const clone = el.cloneNode(true);
        clone.querySelectorAll(".delete-btn").forEach((btn) => btn.remove());
        const imgEl = clone.querySelector("img");
        if (imgEl && imgEl.dataset.izvor) {
            imgEl.setAttribute("src", imgEl.dataset.izvor);
        }
        const data = {
            type: el.classList.contains("note")
                ? "note"
                : el.classList.contains("quote")
                ? "quote"
                : "image",
            className: el.className,
            html: clone.innerHTML,
            left: el.style.left,
            top: el.style.top
        };
        items.push(data);
    });
    localStorage.setItem("visionBoardItems", JSON.stringify(items));
}

function attachDeleteButton(el) {
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "📌";
    delBtn.className = "delete-btn";
    el.appendChild(delBtn);

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        el.remove();
        sacuvajStanjePloce();
    });

    return delBtn;
}

function makeDraggable(el) {
    let offsetX, offsetY;
    const delBtn = attachDeleteButton(el);

    el.addEventListener("mousedown", dragStart);
    el.addEventListener("input", sacuvajStanjePloce);

    function dragStart(e) {
        if (e.target === delBtn) return;
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", dragEnd);
    }

    function drag(e) {
        e.preventDefault();
        el.style.left = e.clientX - offsetX + "px";
        el.style.top = e.clientY - offsetY + "px";
    }

    function dragEnd() {
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", dragEnd);
        sacuvajStanjePloce();
    }
}

addNoteBtn.addEventListener("click", () => {
    const note = document.createElement("div");
    note.className = "note " + colors[Math.floor(Math.random() * colors.length)];
    note.contentEditable = "true";
    note.style.left = Math.random() * 600 + 30 + "px";
    note.style.top = Math.random() * 280 + 20 + "px";
    note.textContent = "Napiši nešto...";
    makeDraggable(note);
    board.appendChild(note);
    sacuvajStanjePloce();
});

addImageBtn.addEventListener("click", () => {
    const div = document.createElement("div");
    div.className = "pinned-img";
    div.style.left = Math.random() * 550 + 30 + "px";
    div.style.top = Math.random() * 250 + 20 + "px";
    const odabrana = sampleImages[Math.floor(Math.random() * sampleImages.length)];
    const img = document.createElement("img");
    img.dataset.izvor = odabrana;
    img.src = kesiraneSlike[odabrana] || odabrana;
    div.appendChild(img);
    makeDraggable(div);
    board.appendChild(div);
    sacuvajStanjePloce();
});

addQuoteBtn.addEventListener("click", () => {
    const q = document.createElement("div");
    q.className = "quote";
    q.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
    q.style.left = Math.random() * 520 + 30 + "px";
    q.style.top = Math.random() * 260 + 20 + "px";
    q.contentEditable = "true";
    makeDraggable(q);
    board.appendChild(q);
    sacuvajStanjePloce();
});

function loadBoard() {
    const data = localStorage.getItem("visionBoardItems");
    if (!data) return;
    const items = JSON.parse(data);
    items.forEach((item) => {
        const div = document.createElement("div");
        div.className = item.className;
        div.style.left = item.left;
        div.style.top = item.top;
        div.innerHTML = item.html;
        const imgEl = div.querySelector("img");
        if (imgEl) {
            const izvor = imgEl.getAttribute("src");
            imgEl.dataset.izvor = izvor;
            if (kesiraneSlike[izvor]) {
                imgEl.src = kesiraneSlike[izvor];
            }
        }
        if (item.type !== "image") div.contentEditable = "true";
        makeDraggable(div);
        board.appendChild(div);
    });
}

clearBtn.addEventListener("click", () => {
    if (confirm("Da li sigurno želite očistiti ploču?")) {
        board.innerHTML = "";
        localStorage.removeItem("visionBoardItems");
    }
});

function ucitajImageObjekat(dataUrl) {
    return new Promise((resolve) => {
        if (!dataUrl) {
            resolve(null);
            return;
        }
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = dataUrl;
    });
}

function zaobljeniPravougaonik(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function nacrtajTekstKartice(ctx, tekst, x, y, maxSirina, visinaLinije, centrirano) {
    const pasusi = tekst.split(/\n+/);
    let trenutniY = y;

    pasusi.forEach((pasus) => {
        const rijeci = pasus.trim().split(/\s+/);
        let linija = "";

        for (let i = 0; i < rijeci.length; i++) {
            const testLinija = linija + rijeci[i] + " ";
            if (ctx.measureText(testLinija).width > maxSirina && i > 0) {
                const ispis = linija.trim();
                const posX = centrirano ? x + maxSirina / 2 : x;
                ctx.fillText(ispis, posX, trenutniY);
                linija = rijeci[i] + " ";
                trenutniY += visinaLinije;
            } else {
                linija = testLinija;
            }
        }

        if (linija.trim()) {
            const posX = centrirano ? x + maxSirina / 2 : x;
            ctx.fillText(linija.trim(), posX, trenutniY);
            trenutniY += visinaLinije;
        }
    });
}

async function kreirajSlikuPloce() {
    await pripremiSveSlike();

    const sirina = board.offsetWidth || 1100;
    const visina = board.offsetHeight || 520;
    const skala = 2;

    const canvas = document.createElement("canvas");
    canvas.width = sirina * skala;
    canvas.height = visina * skala;
    const ctx = canvas.getContext("2d");
    ctx.scale(skala, skala);

    const plutoImg = await ucitajImageObjekat(kesiraneSlike["pluto.png"]);
    if (plutoImg) {
        const omjerPloce = sirina / visina;
        const omjerSlike = plutoImg.width / plutoImg.height;
        let sx = 0, sy = 0, sw = plutoImg.width, sh = plutoImg.height;
        if (omjerSlike > omjerPloce) {
            sw = plutoImg.height * omjerPloce;
            sx = (plutoImg.width - sw) / 2;
        } else {
            sh = plutoImg.width / omjerPloce;
            sy = (plutoImg.height - sh) / 2;
        }
        ctx.drawImage(plutoImg, sx, sy, sw, sh, 0, 0, sirina, visina);
    } else {
        ctx.fillStyle = "#d5b286";
        ctx.fillRect(0, 0, sirina, visina);
        for (let x = 0; x < sirina; x += 12) {
            for (let y = 0; y < visina; y += 12) {
                const hash = (x * 7 + y * 13) % 5;
                if (hash === 0) {
                    ctx.fillStyle = "rgba(139, 94, 60, 0.22)";
                    ctx.fillRect(x, y, 4, 3);
                } else if (hash === 1) {
                    ctx.fillStyle = "rgba(255, 245, 230, 0.26)";
                    ctx.fillRect(x + 3, y + 4, 3, 3);
                }
            }
        }
    }

    const elementi = Array.from(board.querySelectorAll(":scope > div"));
    const bojaMap = {
        color1: "#fdfd96",
        color2: "#ffb6b9",
        color3: "#c6f1e7",
        color4: "#f6d6ad",
        color5: "#d4a5a5",
        color6: "#b5ead7"
    };

    for (const el of elementi) {
        const x = el.offsetLeft;
        const y = el.offsetTop;
        const w = el.offsetWidth;
        const h = el.offsetHeight;

        const klon = el.cloneNode(true);
        klon.querySelectorAll(".delete-btn").forEach((b) => b.remove());
        const tekst = klon.innerText.trim();

        if (el.classList.contains("note")) {
            let pozadina = "#fdfd96";
            for (const k in bojaMap) {
                if (el.classList.contains(k)) {
                    pozadina = bojaMap[k];
                    break;
                }
            }

            ctx.save();
            ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
            ctx.shadowBlur = 10;
            ctx.shadowOffsetY = 4;
            ctx.fillStyle = pozadina;
            zaobljeniPravougaonik(ctx, x, y, w, h, 8);
            ctx.fill();
            ctx.restore();

            ctx.fillStyle = "#0b2545";
            ctx.font = "14px Arial, Helvetica, sans-serif";
            ctx.textAlign = "left";
            nacrtajTekstKartice(ctx, tekst, x + 10, y + 24, w - 20, 19, false);
        } else if (el.classList.contains("quote")) {
            ctx.save();
            ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
            ctx.shadowBlur = 10;
            ctx.shadowOffsetY = 4;
            ctx.fillStyle = "#fff5e6";
            zaobljeniPravougaonik(ctx, x, y, w, h, 8);
            ctx.fill();
            ctx.restore();

            ctx.fillStyle = "#4b382a";
            ctx.font = "italic 14px Georgia, serif";
            ctx.textAlign = "center";
            nacrtajTekstKartice(ctx, tekst, x + 10, y + 24, w - 20, 19, true);
        } else if (el.classList.contains("pinned-img")) {
            const imgTag = el.querySelector("img");
            if (imgTag) {
                const izvor = imgTag.dataset.izvor || imgTag.getAttribute("src");
                const dataUrl = kesiraneSlike[izvor] || (izvor && izvor.startsWith("data:") ? izvor : null);
                const ucitana = await ucitajImageObjekat(dataUrl);
                if (ucitana) {
                    const imgX = x + 10;
                    const imgY = y + 10;
                    const imgW = imgTag.offsetWidth || 120;
                    const imgH = imgTag.offsetHeight || (imgW * (ucitana.height / ucitana.width));
                    ctx.save();
                    zaobljeniPravougaonik(ctx, imgX, imgY, imgW, imgH, 8);
                    ctx.clip();
                    ctx.drawImage(ucitana, imgX, imgY, imgW, imgH);
                    ctx.restore();
                }
            }
        }
    }

    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, sirina - 4, visina - 4);

    return canvas;
}

pngBtn.addEventListener("click", async () => {
    sacuvajStanjePloce();
    const canvas = await kreirajSlikuPloce();
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "vision_board.png";
    link.click();
});

pdfBtn.addEventListener("click", async () => {
    sacuvajStanjePloce();
    const canvas = await kreirajSlikuPloce();
    const imgData = canvas.toDataURL("image/jpeg", 0.98);

    const kontejner = document.createElement("div");
    kontejner.style.width = "100%";
    const slika = document.createElement("img");
    slika.src = imgData;
    slika.style.width = "100%";
    kontejner.appendChild(slika);

    const options = {
        margin: 0.25,
        filename: "vision_board.pdf",
        image: { type: "jpeg", quality: 0.98 },
        jsPDF: { unit: "in", format: "a4", orientation: "landscape" }
    };

    html2pdf().set(options).from(kontejner).save();
});

mailBtn.addEventListener("click", () => {
    mailGreska.textContent = "";
    primalacEmail.value = "";
    mailModal.classList.add("otvoren");
    primalacEmail.focus();
});

ponistiMailBtn.addEventListener("click", () => {
    mailModal.classList.remove("otvoren");
});

posaljiMailBtn.addEventListener("click", () => {
    const email = primalacEmail.value.trim();
    if (!email || !email.includes("@")) {
        mailGreska.textContent = "Unesite ispravnu e-mail adresu.";
        return;
    }

    const predmet = encodeURIComponent("IPI Akademija - Vision Board");
    const tijelo = encodeURIComponent("Pozdrav,\n\nŠaljem vam svoj rad sa Vision Boarda iz Student Fun Zone.\n\nLijep pozdrav!");
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${predmet}&body=${tijelo}`;
    mailModal.classList.remove("otvoren");
});

pripremiSveSlike().then(() => {
    loadBoard();
    javiVisinu();
});

window.addEventListener("load", javiVisinu);
window.addEventListener("resize", javiVisinu);