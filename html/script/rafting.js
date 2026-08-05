const cards = document.querySelectorAll(".card");

const modais = document.querySelectorAll(".modal");

const fechar = document.querySelectorAll(".fechar");

cards.forEach(card=>{

    card.addEventListener("click",()=>{

        const id = card.dataset.modal;

        document.getElementById(id).style.display="flex";

    });

});

fechar.forEach(botao=>{

    botao.addEventListener("click",()=>{

        botao.parentElement.parentElement.style.display="none";

    });

});

window.onclick=(e)=>{

    modais.forEach(modal=>{

        if(e.target===modal){

            modal.style.display="none";

        }

    });

}