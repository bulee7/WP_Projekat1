const modal = document.getElementById("taskModal");
const taskInput = document.getElementById("taskInput");
const clearModal = document.getElementById("clearModal");
const mailModal = document.getElementById("mailModal");
const primalacEmail = document.getElementById("primalacEmail");
const mailGreska = document.getElementById("mailGreska");

function javiVisinu() {
    const okvir = document.getElementById("glavniOkvir");
    if (okvir && window.parent && window.parent !== window) {
        window.parent.postMessage({
            tip: "visinaAlata",
            visina: okvir.offsetHeight + 4
        }, "*");
    }
}

function sacuvajZadatke() {
    const podaci = {
        todo: [],
        progress: [],
        done: []
    };

    document.querySelectorAll(".column").forEach((col) => {
        const status = col.getAttribute("data-status");
        col.querySelectorAll(".task").forEach((t) => {
            podaci[status].push(t.textContent);
        });
    });

    localStorage.setItem("kanbanZadaci", JSON.stringify(podaci));
    javiVisinu();
}

function ucitajZadatke() {
    const spremljeno = localStorage.getItem("kanbanZadaci");
    if (!spremljeno) return;

    const podaci = JSON.parse(spremljeno);
    ["todo", "progress", "done"].forEach((status) => {
        const lista = document.querySelector(`[data-status="${status}"] .taskList`);
        if (!lista || !Array.isArray(podaci[status])) return;
        podaci[status].forEach((tekst) => {
            lista.appendChild(createTask(tekst));
        });
    });
}

document.getElementById("addTaskBtn").addEventListener("click", () => {
    modal.style.display = "block";
    taskInput.value = "";
    taskInput.focus();
});

function addTaskFromInput() {
    const text = taskInput.value.trim();
    if (text === "") return;

    const task = createTask(text);
    document.querySelector('[data-status="todo"] .taskList').appendChild(task);

    modal.style.display = "none";
    sacuvajZadatke();
}

document.getElementById("modalAdd").addEventListener("click", addTaskFromInput);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        addTaskFromInput();
    }
});

document.getElementById("modalCancel").addEventListener("click", () => {
    modal.style.display = "none";
});

function createTask(text) {
    const task = document.createElement("div");
    task.classList.add("task");
    task.textContent = text;
    task.draggable = true;

    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
        sacuvajZadatke();
    });

    return task;
}

document.querySelectorAll(".taskList").forEach((list) => {
    list.addEventListener("dragover", (e) => {
        e.preventDefault();
        const dragging = document.querySelector(".dragging");
        if (dragging && dragging.parentElement !== list) {
            list.appendChild(dragging);
        }
    });
});

document.getElementById("clearBoardBtn").addEventListener("click", () => {
    clearModal.style.display = "block";
});

document.getElementById("clearYes").addEventListener("click", () => {
    document.querySelectorAll(".taskList").forEach((list) => {
        list.innerHTML = "";
    });
    localStorage.removeItem("kanbanZadaci");
    clearModal.style.display = "none";
    javiVisinu();
});

document.getElementById("clearNo").addEventListener("click", () => {
    clearModal.style.display = "none";
});

document.getElementById("mailBtn").addEventListener("click", () => {
    mailGreska.textContent = "";
    primalacEmail.value = "";
    mailModal.style.display = "block";
    primalacEmail.focus();
});

document.getElementById("ponistiMailBtn").addEventListener("click", () => {
    mailModal.style.display = "none";
});

document.getElementById("posaljiMailBtn").addEventListener("click", () => {
    const email = primalacEmail.value.trim();
    if (!email || !email.includes("@")) {
        mailGreska.textContent = "Unesite ispravnu e-mail adresu.";
        return;
    }

    const predmet = encodeURIComponent("IPI Akademija - Kanban ploča");
    const tijelo = encodeURIComponent("Pozdrav,\n\nŠaljem vam pregled zadataka sa Kanban ploče iz Student Fun Zone.\n\nLijep pozdrav!");
    window.location.href = `mailto:${encodeURIComponent(email)}?subject=${predmet}&body=${tijelo}`;
    mailModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === clearModal) {
        clearModal.style.display = "none";
    }
    if (e.target === modal) {
        modal.style.display = "none";
    }
    if (e.target === mailModal) {
        mailModal.style.display = "none";
    }
});

function prelomiTekstKanban(ctx, tekst, x, y, maxSirina, visinaLinije) {
    const rijeci = tekst.split(/\s+/);
    let linija = "";
    let trenutniY = y;

    for (let i = 0; i < rijeci.length; i++) {
        const testLinija = linija + rijeci[i] + " ";
        if (ctx.measureText(testLinija).width > maxSirina && i > 0) {
            ctx.fillText(linija.trim(), x, trenutniY);
            linija = rijeci[i] + " ";
            trenutniY += visinaLinije;
        } else {
            linija = testLinija;
        }
    }

    if (linija.trim()) {
        ctx.fillText(linija.trim(), x, trenutniY);
        trenutniY += visinaLinije;
    }
    return trenutniY - y;
}

function kreirajSlikuKanbanPloce() {
    const kolone = Array.from(document.querySelectorAll(".column"));
    const podaciKolona = kolone.map((col) => {
        const naslov = col.querySelector("h2").textContent.trim();
        const zadaci = Array.from(col.querySelectorAll(".task")).map((t) => t.textContent.trim());
        return { naslov, zadaci };
    });

    const maxZadataka = Math.max(3, ...podaciKolona.map((k) => k.zadaci.length));
    const sirina = 1140;
    const visina = Math.max(420, 150 + maxZadataka * 64);
    const skala = 2;

    const canvas = document.createElement("canvas");
    canvas.width = sirina * skala;
    canvas.height = visina * skala;
    const ctx = canvas.getContext("2d");
    ctx.scale(skala, skala);

    ctx.fillStyle = "#0b2545";
    ctx.fillRect(0, 0, sirina, visina);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px Arial, Helvetica, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Kanban ploča - Student Fun Zone", sirina / 2, 42);

    ctx.fillStyle = "#f97316";
    ctx.fillRect(40, 56, sirina - 80, 3);

    const razmak = 24;
    const kolonaSirina = (sirina - 80 - razmak * 2) / 3;
    const kolonaTop = 80;
    const kolonaVisina = visina - 110;

    podaciKolona.forEach((kol, idx) => {
        const x = 40 + idx * (kolonaSirina + razmak);

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x, kolonaTop, kolonaSirina, kolonaVisina);

        ctx.fillStyle = "#0284c7";
        ctx.fillRect(x, kolonaTop, kolonaSirina, 5);

        ctx.fillStyle = "#0b2545";
        ctx.font = "bold 19px Arial, Helvetica, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(kol.naslov, x + kolonaSirina / 2, kolonaTop + 34);

        let trenutniY = kolonaTop + 56;
        kol.zadaci.forEach((tekst) => {
            const procijenjenaVisina = Math.max(40, Math.ceil(tekst.length / 32) * 20 + 20);

            ctx.fillStyle = "#fff7a8";
            ctx.fillRect(x + 14, trenutniY, kolonaSirina - 28, procijenjenaVisina);
            ctx.strokeStyle = "#e5d97b";
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 14, trenutniY, kolonaSirina - 28, procijenjenaVisina);

            ctx.fillStyle = "#222222";
            ctx.font = "bold 14px Arial, Helvetica, sans-serif";
            ctx.textAlign = "left";
            prelomiTekstKanban(ctx, tekst, x + 24, trenutniY + 24, kolonaSirina - 48, 19);

            trenutniY += procijenjenaVisina + 12;
        });
    });

    return canvas;
}

document.getElementById("pngBtn").addEventListener("click", () => {
    const canvas = kreirajSlikuKanbanPloce();
    const link = document.createElement("a");
    link.download = "kanban_board.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});

document.getElementById("pdfBtn").addEventListener("click", () => {
    const canvas = kreirajSlikuKanbanPloce();
    const imgData = canvas.toDataURL("image/jpeg", 0.98);

    const kontejner = document.createElement("div");
    kontejner.style.width = "100%";
    const slika = document.createElement("img");
    slika.src = imgData;
    slika.style.width = "100%";
    kontejner.appendChild(slika);

    const options = {
        margin: 0.25,
        filename: "kanban_board.pdf",
        image: { type: "jpeg", quality: 0.98 },
        jsPDF: { unit: "in", format: "a4", orientation: "landscape" }
    };

    html2pdf().set(options).from(kontejner).save();
});

ucitajZadatke();
window.addEventListener("load", javiVisinu);
window.addEventListener("resize", javiVisinu);