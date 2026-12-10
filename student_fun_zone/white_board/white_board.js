const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const markerBtn = document.getElementById("markerBtn");
const markerSize = document.getElementById("markerSize");
const markerVrijednost = document.getElementById("markerVrijednost");
const markerGrupa = document.getElementById("markerGrupa");

const eraserBtn = document.getElementById("eraserBtn");
const eraserSize = document.getElementById("eraserSize");
const gumicaVrijednost = document.getElementById("gumicaVrijednost");
const gumicaGrupa = document.getElementById("gumicaGrupa");

const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const pdfBtn = document.getElementById("pdfBtn");
const mailBtn = document.getElementById("mailBtn");

const mailModal = document.getElementById("mailModal");
const primalacEmail = document.getElementById("primalacEmail");
const mailGreska = document.getElementById("mailGreska");
const posaljiMailBtn = document.getElementById("posaljiMailBtn");
const ponistiMailBtn = document.getElementById("ponistiMailBtn");

let drawing = false;
let currentColor = colorPicker.value;
let isErasing = false;

const gumicaSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"><g transform="rotate(-35 14 14)"><rect x="4" y="8" width="20" height="12" rx="2" fill="#f97316" stroke="#0b2545" stroke-width="2"/><rect x="4" y="8" width="7" height="12" rx="1" fill="#e0f2fe" stroke="#0b2545" stroke-width="2"/></g></svg>`;
const gumicaKursor = `url("data:image/svg+xml;utf8,${encodeURIComponent(gumicaSvg)}") 6 22, cell`;
const markerKursor = "url('marker.png') 0 30, crosshair";

function javiVisinu() {
    const okvir = document.getElementById("glavniOkvir");
    if (okvir && window.parent && window.parent !== window) {
        window.parent.postMessage({
            tip: "visinaAlata",
            visina: okvir.offsetHeight + 4
        }, "*");
    }
}

function aktivirajMarker() {
    isErasing = false;
    markerBtn.classList.add("aktivno");
    markerGrupa.classList.add("aktivna-grupa");
    eraserBtn.classList.remove("aktivno");
    gumicaGrupa.classList.remove("aktivna-grupa");
    canvas.style.cursor = markerKursor;
}

function aktivirajGumicu() {
    isErasing = true;
    eraserBtn.classList.add("aktivno");
    gumicaGrupa.classList.add("aktivna-grupa");
    markerBtn.classList.remove("aktivno");
    markerGrupa.classList.remove("aktivna-grupa");
    canvas.style.cursor = gumicaKursor;
}

function fillCanvasBackground() {
    ctx.save();
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
}

function startDraw(e) {
    drawing = true;
    ctx.beginPath();
    draw(e);
}

function endDraw() {
    drawing = false;
    ctx.beginPath();
}

function draw(e) {
    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX = e.clientX !== undefined ? e.clientX : e.touches?.[0]?.clientX;
    const clientY = e.clientY !== undefined ? e.clientY : e.touches?.[0]?.clientY;

    if (clientX === undefined || clientY === undefined) return;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.lineWidth = isErasing ? eraserSize.value : markerSize.value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = isErasing ? "#FFFFFF" : currentColor;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
}

canvas.addEventListener("mousedown", startDraw);
window.addEventListener("mouseup", endDraw);
canvas.addEventListener("mousemove", draw);

canvas.addEventListener("touchstart", (e) => {
    startDraw(e);
}, { passive: false });

canvas.addEventListener("touchmove", (e) => {
    draw(e);
    e.preventDefault();
}, { passive: false });

window.addEventListener("touchend", endDraw);

colorPicker.addEventListener("input", () => {
    currentColor = colorPicker.value;
    aktivirajMarker();
});

markerBtn.addEventListener("click", aktivirajMarker);

markerSize.addEventListener("input", () => {
    markerVrijednost.textContent = markerSize.value + "px";
    aktivirajMarker();
});

eraserBtn.addEventListener("click", aktivirajGumicu);

eraserSize.addEventListener("input", () => {
    gumicaVrijednost.textContent = eraserSize.value + "px";
    aktivirajGumicu();
});

clearBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

saveBtn.addEventListener("click", () => {
    fillCanvasBackground();
    const image = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = image;
    link.download = "whiteboard_crtez.png";
    link.click();
});

pdfBtn.addEventListener("click", () => {
    fillCanvasBackground();
    const slika = document.createElement("img");
    slika.src = canvas.toDataURL("image/png");
    slika.style.width = "100%";

    const options = {
        margin: 0.3,
        filename: "whiteboard_crtez.pdf",
        image: { type: "jpeg", quality: 0.98 },
        jsPDF: { unit: "in", format: "a4", orientation: "landscape" }
    };

    html2pdf().set(options).from(slika).save();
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

    const predmet = encodeURIComponent("IPI Akademija - Whiteboard crtež");
    const tijelo = encodeURIComponent("Pozdrav,\n\nŠaljem vam rad sa Interaktivnog Whiteboarda iz Student Fun Zone.\n\nLijep pozdrav!");
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${predmet}&body=${tijelo}`;
    mailModal.classList.remove("otvoren");
});

aktivirajMarker();
window.addEventListener("load", javiVisinu);
window.addEventListener("resize", javiVisinu);