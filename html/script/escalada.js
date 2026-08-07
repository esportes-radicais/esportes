document.addEventListener('DOMContentLoaded', () => {
    
    const btnSobre = document.getElementById('btnAbrirSobre');
    const btnEquipamentos = document.getElementById('btnAbrirEquipamentos');
    const btnLocais = document.getElementById('btnAbrirLocais');

   
    const modalSurfe = document.getElementById('modalSurfe');
    const modalEquipamentos = document.getElementById('modalEquipamentos');
    const modalLocais = document.getElementById('modalLocais');

    const listaModais = [modalSurfe, modalEquipamentos, modalLocais];

    function abrirModal(modal) {
        if (modal) modal.classList.add('ativo');
    }

    function fecharModais() {
        listaModais.forEach(m => {
            if (m) m.classList.remove('ativo');
        });
    }

    if (btnSobre) btnSobre.addEventListener('click', () => abrirModal(modalSurfe));
    if (btnEquipamentos) btnEquipamentos.addEventListener('click', () => abrirModal(modalEquipamentos));
    if (btnLocais) btnLocais.addEventListener('click', () => abrirModal(modalLocais));

    document.querySelectorAll('.btn-fechar').forEach(btn => {
        btn.addEventListener('click', fecharModais);
    });

    window.addEventListener('click', (event) => {
        listaModais.forEach(m => {
            if (event.target === m) fecharModais();
        });
    });
});