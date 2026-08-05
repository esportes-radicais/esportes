document.addEventListener('DOMContentLoaded', () => {

    const btnSobre = document.getElementById('btnAbrirSobre');
    const btnEquipamentos = document.getElementById('btnAbrirEquipamentos');
    const btnLocais = document.getElementById('btnAbrirLocais');


    const modalSurfe = document.getElementById('modalSurfe');
    const modalEquipamentos = document.getElementById('modalEquipamentos');
    const modalLocais = document.getElementById('modalLocais');

    const listaModais = [modalSurfe, modalEquipamentos, modalLocais];

    // Função para abrir um modal específico
    function abrir(modal) {
        if (modal) modal.classList.add('ativo');
    }

    function fechar() {
        listaModais.forEach(m => {
            if (m) m.classList.remove('ativo');
        });
    }

    if (btnSobre) btnSobre.addEventListener('click', () => abrir(modalSurfe));
    if (btnEquipamentos) btnEquipamentos.addEventListener('click', () => abrir(modalEquipamentos));
    if (btnLocais) btnLocais.addEventListener('click', () => abrir(modalLocais));

    document.querySelectorAll('.btn-fechar').forEach(btn => {
        btn.addEventListener('click', fechar);
    });

    window.addEventListener('click', (e) => {
        listaModais.forEach(m => {
            if (e.target === m) fechar();
        });
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') fechar();
    });
});