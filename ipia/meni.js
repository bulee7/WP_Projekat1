document.addEventListener("DOMContentLoaded", function () {
    const padajuciKontejneri = document.querySelectorAll(".meni-padajuci");

    padajuciKontejneri.forEach(function (kontejner) {
        const dugme = kontejner.querySelector(".meni-padajuci-dugme");
        if (!dugme) return;

        dugme.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();

            padajuciKontejneri.forEach(function (drugi) {
                if (drugi !== kontejner) {
                    drugi.classList.remove("otvoren");
                }
            });

            kontejner.classList.toggle("otvoren");
        });
    });

    document.addEventListener("click", function () {
        padajuciKontejneri.forEach(function (kontejner) {
            kontejner.classList.remove("otvoren");
        });
    });
});