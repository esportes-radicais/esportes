// Função para controlar a abertura/fechamento dos modais
function gerenciarModal(idBotao, idModal, idFechar) {
    const btn = document.getElementById(idBotao);
    const modal = document.getElementById(idModal);
    const btnFechar = document.getElementById(idFechar);

    if (btn && modal && btnFechar) {
        // Abre o modal
        btn.addEventListener('click', () => {
            modal.style.display = 'flex'; // Ou 'block', dependendo do seu CSS
        });

        // Fecha o modal pelo botão X
        btnFechar.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Fecha o modal ao clicar fora do conteúdo
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

// Inicializa os 3 modais
gerenciarModal('btnAbrirSobre', 'modalSurfe', 'fecharModalSurfe');
gerenciarModal('btnAbrirEquipamentos', 'modalEquipamentos', 'fecharModalEquipamentos');
gerenciarModal('btnAbrirLocais', 'modalLocais', 'fecharModalLocais');