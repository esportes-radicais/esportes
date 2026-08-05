document.addEventListener('DOMContentLoaded', () => {
    // Referência aos botões
    const btnSobre = document.getElementById('btnAbrirSobre');
    const btnEquipamentos = document.getElementById('btnAbrirEquipamentos');
    const btnLocais = document.getElementById('btnAbrirLocais');

    // Referência aos modais
    const modalSurfe = document.getElementById('modalSurfe');
    const modalEquipamentos = document.getElementById('modalEquipamentos');
    const modalLocais = document.getElementById('modalLocais');

    const listaModais = [modalSurfe, modalEquipamentos, modalLocais];

    function abrir(modal) {
        if (modal) modal.classList.add('ativo');
    }

    function fechar() {
        listaModais.forEach(m => {
            if (m) m.classList.remove('ativo');
        });
    }

    // Eventos de clique nos botões principais
    if (btnSobre) btnSobre.addEventListener('click', () => abrir(modalSurfe));
    if (btnEquipamentos) btnEquipamentos.addEventListener('click', () => abrir(modalEquipamentos));
    if (btnLocais) btnLocais.addEventListener('click', () => abrir(modalLocais));

    // Botões "X" de fechar
    document.querySelectorAll('.btn-fechar').forEach(btn => {
        btn.addEventListener('click', fechar);
    });

    // Clique fora do card (overlay) para fechar
    window.addEventListener('click', (e) => {
        listaModais.forEach(m => {
            if (e.target === m) fechar();
        });
    });

    // Tecla ESC para fechar
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') fechar();
    });
});