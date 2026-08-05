document.addEventListener("DOMContentLoaded", () => {

    const modalObra = document.getElementById("modalObra");
    const fecharModalBtn = document.getElementById("fecharModal");
    const btnCancelar = document.querySelector(".btn-cancelar");
    const tituloModal = document.getElementById("tituloModal");
    const formObra = document.getElementById("formObra");

    const botoesAdicionar = document.querySelectorAll(".btn-adicionar");

    const selectArtista = document.getElementById("selectArtista");
    const inputNomeObra = document.getElementById("nomeObra");
    const inputDataObra = document.getElementById("dataObra");
    const listaObrasGrid = document.getElementById("listaObras");

    const imagemPreview = document.getElementById("imagemPreview");
    const btnAlterarImagem = document.getElementById("btnAlterarImagem");
    const imagemInput = document.getElementById("imagemInput");

    const IMAGEM_PADRAO =
        "https://via.placeholder.com/300x300/141618/8e949d?text=Sem+Imagem";


    botoesAdicionar.forEach((botao) => {

        botao.addEventListener("click", () => {

            const titulo = botao.querySelector("span")
                ? botao.querySelector("span").textContent
                : botao.textContent;

            tituloModal.textContent = titulo;

            formObra.reset();

            if (imagemPreview) {
                imagemPreview.src = IMAGEM_PADRAO;
            }

            modalObra.classList.add("ativo");

        });

    });

    function fecharModal() {
        modalObra.classList.remove("ativo");
    }

    fecharModalBtn.addEventListener("click", fecharModal);

    btnCancelar.addEventListener("click", fecharModal);

    modalObra.addEventListener("click", (e) => {

        if (e.target === modalObra) {
            fecharModal();
        }

    });


    if (btnAlterarImagem && imagemInput) {

        btnAlterarImagem.addEventListener("click", () => {

            imagemInput.click();

        });

        imagemInput.addEventListener("change", (event) => {

            const arquivo = event.target.files[0];

            if (!arquivo) return;

            if (arquivo.size > 5 * 1024 * 1024) {

                alert("O arquivo deve ter no máximo 5MB.");

                imagemInput.value = "";

                return;

            }

            const leitor = new FileReader();

            leitor.onload = (e) => {

                imagemPreview.src = e.target.result;

            };

            leitor.readAsDataURL(arquivo);

        });

    }

    inputDataObra.addEventListener("input", (e) => {

        e.target.value = e.target.value.replace(/[^0-9-]/g, "");

    });

    formObra.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!selectArtista.value) {
            alert("Selecione um artista.");
            return;
        }

        if (!inputNomeObra.value.trim()) {
            alert("Informe o nome.");
            return;
        }

        if (!inputDataObra.value.trim()) {
            alert("Informe uma data.");
            return;
        }

        const novaObra = {

            artista:
                selectArtista.options[selectArtista.selectedIndex].text,

            nome: inputNomeObra.value.trim(),

            data: inputDataObra.value.trim(),

            imagem:
                imagemPreview.src !== IMAGEM_PADRAO
                    ? imagemPreview.src
                    : "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=600"

        };

        renderizarCardObra(novaObra);

        alert("Obra salva com sucesso!");

        fecharModal();

    });


    function renderizarCardObra(obra) {
        const card = `
            <div class="card-obra">
                <div class="card-thumb">
                    <img src="${obra.imagem}" alt="${obra.nome}">
                </div>
                <div class="card-info">
                    <h3>${obra.nome}</h3>
                    <p class="artista-nome">
                        ${obra.artista}
                    </p>
                    <span class="obra-data">
                        ${obra.data}
                    </span>
                </div>
            </div>
        `;

        listaObrasGrid.insertAdjacentHTML("afterbegin", card);

    }

});