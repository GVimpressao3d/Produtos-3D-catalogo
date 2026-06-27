document.addEventListener("DOMContentLoaded", function () {

    // ================= BUSCA =================
    const pesquisa = document.getElementById("pesquisa");

    pesquisa.addEventListener("keyup", function () {

        const texto = pesquisa.value.toLowerCase();
        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            const nome = card.querySelector("h2").textContent.toLowerCase();
            card.style.display = nome.includes(texto) ? "flex" : "none";
        });

    });

    // ================= CARROSSEL =================
    document.querySelectorAll(".card").forEach(card => {

        const carrossel = card.querySelector(".carrossel");
        const imagens = carrossel.querySelectorAll(".slide");
        const btnEsq = carrossel.querySelector(".esquerda");
        const btnDir = carrossel.querySelector(".direita");

        let index = 0;

        function mostrar(i) {

            imagens.forEach(img => img.classList.remove("active"));

            if (i < 0) i = imagens.length - 1;
            if (i >= imagens.length) i = 0;

            index = i;
            imagens[index].classList.add("active");
        }

        btnDir.addEventListener("click", () => mostrar(index + 1));
        btnEsq.addEventListener("click", () => mostrar(index - 1));

        mostrar(0);
    });

});