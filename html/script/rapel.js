document.addEventListener('DOMContentLoaded', () => {

    const botoes = {
        'btnAbrirSobre': document.getElementById('modalSurfe'),
        'btnAbrirEquipamentos': document.getElementById('modalEquipamentos'),
        'btnAbrirLocais': document.getElementById('modalLocais')
    };

    Object.keys(botoes).forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            btn.addEventListener('click', () => {
                botoes[id].classList.add('ativo');
            });
        }
    });

    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('ativo'));
        });
    });

    window.addEventListener('click', (e) => {
        document.querySelectorAll('.modal-overlay').forEach(m => {
            if (e.target === m) m.classList.remove('ativo');
        });
    });
});