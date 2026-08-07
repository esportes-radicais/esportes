document.addEventListener('DOMContentLoaded', () => {
  
    const botoes = {
        'btnAbrirSobre': document.getElementById('modalSurfe'),
        'btnAbrirEquipamentos': document.getElementById('modalEquipamentos'),
        'btnAbrirLocais': document.getElementById('modalLocais')
    };

   
    Object.keys(botoes).forEach(idBtn => {
        const btn = document.getElementById(idBtn);
        if (btn) {
            btn.addEventListener('click', () => {
                botoes[idBtn].classList.add('ativo');
            });
        }
    });

   
    document.querySelectorAll('.fechar-x').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.modal').forEach(m => m.classList.remove('ativo'));
        });
    });

  
    window.addEventListener('click', (e) => {
        document.querySelectorAll('.modal').forEach(m => {
            if (e.target === m) {
                m.classList.remove('ativo');
            }
        });
    });
});