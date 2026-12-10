const forma = document.getElementById("kontaktForma");
const potvrda = document.getElementById("porukaPotvrde");
const obrisiBtn = document.getElementById("obrisiBtn");

forma.addEventListener("submit", function (e) {
    e.preventDefault();

    const ime = document.getElementById("ime").value.trim();
    const prezime = document.getElementById("prezime").value.trim();
    const posiljalac = document.getElementById("email").value.trim();
    const tema = document.getElementById("tema").value;
    const poruka = document.getElementById("poruka").value.trim();

    const primalac = (tema === "Prijava i upis" || tema === "Raspored nastave")
        ? "studentska@ipi-akademija.ba"
        : "info@ipi-akademija.ba";

    const punoIme = ime + " " + prezime;
    const predmet = encodeURIComponent("IPI Kontakt: " + tema + " - " + punoIme);
    const tekstMaila = encodeURIComponent(
        "Ime i prezime: " + punoIme + "\n" +
        "E-mail pošiljaoca: " + posiljalac + "\n" +
        "Oblast upita: " + tema + "\n\n" +
        "Poruka:\n" + poruka
    );

    potvrda.style.display = "block";
    window.location.href = "mailto:" + primalac + "?subject=" + predmet + "&body=" + tekstMaila;
});

obrisiBtn.addEventListener("click", function () {
    potvrda.style.display = "none";
});