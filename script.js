const btnPesquisar = document.getElementById("btnpesquisar");
const btnLimpar = document.getElementById("btnlimpar");
const resultadosGrid = document.getElementById("resultadosGrid");

btnPesquisar.addEventListener("click", event => {
    event.preventDefault();
    const inputFilme = document.getElementById("filmeInput");
    const valorFilme = inputFilme.value.trim();

    if (valorFilme === "") {
        alert("Por favor, digite o nome de um filme.");
        return;
    }

    // API oficial da Wikipedia em Português (não sofre bloqueio de CORS nem de rede)
    const url = `https://pt.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(valorFilme)}&gsrlimit=4&prop=pageimages|extracts&exintro&explaintext&exchars=150&pithumbsize=300&format=json&origin=*`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro na resposta: " + response.status);
            }
            return response.json();
        })
        .then(data => {
            if (!data.query || !data.query.pages) {
                alert("Nenhum filme encontrado! Tente outro nome.");
                return;
            }
            // Converte o objeto de páginas retornado pela Wikipedia em uma lista
            const lista = Object.values(data.query.pages);
            mostrarResultados(lista);
        })
        .catch(erro => {
            console.error("Detalhe do erro:", erro);
            alert("Erro ao conectar: " + erro.message);
        });
});

function mostrarResultados(lista) {
    resultadosGrid.innerHTML = "";

    lista.forEach(filme => {
        const titulo = filme.title || "Sem título";
        const imagem = filme.thumbnail ? filme.thumbnail.source : "https://via.placeholder.com/210x295?text=Sem+Imagem";
        const sinopse = filme.extract || "Sinopse não disponível.";

        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
            <img src="${imagem}" alt="${titulo}">
            <div class="card-info">
                <h3>${titulo}</h3>
                <p class="sinopse">${sinopse}</p>
            </div>
        `;

        resultadosGrid.appendChild(card);
    });
}

btnLimpar.addEventListener("click", () => {
    document.querySelector("#filmeInput").value = "";
    resultadosGrid.innerHTML = "";
});