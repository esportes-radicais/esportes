document.addEventListener('DOMContentLoaded', () => {
    // Referência aos botões da home
    const btnSobre = document.getElementById('btnAbrirSobre');
    const btnEquipamentos = document.getElementById('btnAbrirEquipamentos');
    const btnLocais = document.getElementById('btnAbrirLocais');

    // Referência aos 3 modais no HTML
    const modalSurfe = document.getElementById('modalSurfe');
    const modalEquipamentos = document.getElementById('modalEquipamentos');
    const modalLocais = document.getElementById('modalLocais');

    const listaModais = [modalSurfe, modalEquipamentos, modalLocais];

    // Função para abrir um modal específico
    function abrir(modal) {
        if (modal) modal.classList.add('ativo');
    }

    // Função para fechar todos os modais abertos
    function fechar() {
        listaModais.forEach(m => {
            if (m) m.classList.remove('ativo');
        });
    }

    // Eventos de clique nos botões principais
    if (btnSobre) btnSobre.addEventListener('click', () => abrir(modalSurfe));
    if (btnEquipamentos) btnEquipamentos.addEventListener('click', () => abrir(modalEquipamentos));
    if (btnLocais) btnLocais.addEventListener('click', () => abrir(modalLocais));

    // Eventos para o botão 'X' dentro de cada modal
    document.querySelectorAll('.btn-fechar').forEach(btn => {
        btn.addEventListener('click', fechar);
    });

    // Clique fora do card (na mascara/overlay escura) fecha o modal
    window.addEventListener('click', (e) => {
        listaModais.forEach(m => {
            if (e.target === m) fechar();
        });
    });

    // Pressionar a tecla 'ESC' também fecha o modal
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') fechar();
    });
});