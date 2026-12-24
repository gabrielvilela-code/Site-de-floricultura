// 1. Carrosel do Banner


const slide = document.querySelectorAll('.slide')
const btnprev = window.document.getElementById('prev')
const btnnext = window.document.getElementById('next')
const pontos = document.querySelectorAll('.ponto')


let ativoS = 0;

function hideslide(){
    slide.forEach(item => item.classList.remove("on"))
    pontos.forEach(item => item.classList.remove("on"))
}

function mostrarSlide(){
    slide[ativoS].classList.add('on')
    pontos[ativoS].classList.add('on')

}

function nextslider(){
    hideslide()
    if(ativoS === slide.length -1){
        ativoS = 0

    }else{
       ativoS++ 
    }
    mostrarSlide()
}
function prevslider(){
    hideslide()
    if(ativoS === 0){
        ativoS = slide.length -1

    }else{
       ativoS-- 
    }
    mostrarSlide()
}

btnnext.addEventListener('click',nextslider)
btnprev.addEventListener('click', prevslider)
// 1. Carrosel do Banner


// 2 Filtro das Categorias

const Botoescategorias = document.querySelectorAll(".seta-produto");

const produtos = document.querySelectorAll(".produto");

const btnmostrar = document.getElementById("mostrar-todos");

Botoescategorias.forEach(function(botao){
    botao.addEventListener("click", function(){
        const categoriaSelecionada = botao.dataset.categoria;

        produtos.forEach(function(produto){
            if(produto.dataset.categoria ===categoriaSelecionada){
              produto.classList.remove("oculto");
            } else{
                 produto.classList.add("oculto");
            }

        });
        
    });
});

// 3 mostrar todos
const mostrar = document.getElementById('mostrar-todos')

btnmostrar.addEventListener('click', function(){
    produtos.forEach(function(produto){
        produto.classList.remove("oculto");
    
});
})

// 4 pesquisar produtos
const campobusca = window.document.getElementById("campo-busca")
const btnbuscar = document.getElementById("btn-buscar")

function pesquisarprodutos(){
    const textodigitado = campobusca.value.toLocaleLowerCase().trim();

    produtos.forEach(function(produto){
        const nomeproduto = produto.innerHTML.toLocaleLowerCase();

        if(nomeproduto.includes(textodigitado)){
            produto.classList.remove("oculto");
        }else{
            produto.classList.add("oculto")
        }
    });
}