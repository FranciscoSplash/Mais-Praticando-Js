const produtos = [
    { id: 1, nome: "Teclado Gamer", categoria: "Periféricos", preco: 120.90 },
    { id: 2, nome: "Mouse Sem Fio", categoria: "Periféricos", preco: 89.90 },
    { id: 3, nome: "Monitor 24 Polegadas", categoria: "Monitores", preco: 799.90 },
    { id: 4, nome: "Headset USB", categoria: "Áudio", preco: 149.90 },
    { id: 5, nome: "Notebook", categoria: "Computadores", preco: 3299.90 },
    { id: 6, nome: "Webcam HD", categoria: "Acessórios", preco: 199.90 }
];

const campoBusca = document.getElementById("campoBusca");
const ordenacao= document.getElementById("ordenacao");
const listaProdutos= document.getElementById("listaProdutos");

function mostrarProdutos(){
//pega o valor digitado  na busca e converte para maiusculo
let textoBusca = campoBusca.value.toLowerCase();
let produtosFiltrados = produtos.filter(produto=>produto.nome.toLowerCase().includes(textoBusca))


//filtro de ordenacao



//verificar se a opcao selecionada nome A-Z

if(ordenacao.value ==='nome-az'){

    //ordena o array de produtos

    produtosFiltrados.sort((a, b)=>{
        //localCompare reorna
        // se for negativo o a vem antes
        //se for positivo o b vem antes
        // se for 0 sao iguais
        return a.nome.localeCompare(b.nome)
    })     
    //verificar se a opcao e z-a
    
    if(ordenacao.value ==='nome-za'){
         // ordena invertido a comparacao
         produtosFiltrados.sort((a,b)=>{
            //trocamos a ordem (b com a)
            //isso faz inverter (z-a)
            return b.nome.localeCompare(a.nome)
        })
    }
    //verificar se é menor preco

    if(ordenacao.value==='preco-menor'){
        //ordena pelos precos

        produtosFiltrados.sort((a,b)=>{
            //subtrai os valores
            //se der negativos ->  vem antes do b(menor preco)
            //se der positivo-> b vem antes
            return a.preco - b.preco;
        })
    }

    //verificar se é maior preco
    if(ordenacao.value==='preco-maior'){
        //ordena maior preco para o menor
        produtosFiltrados.sort((a,b)=>{
            //inverte  a subtracao
            //agora o maior valor vem primeiro
            return b.preco - a.preco;
        })
    }
}  

//limpar a tela
listaProdutos.innerHTML="";

//se n encontrar nenhum produto
if(produtosFiltrados.length===0){
    listaProdutos.innerHTML="<p class'mensagem'>Nenhum produto encontrado</p>"
}                                                                    
//criar o card primeiro para cada produto
for(let i =0; i<produtosFiltrados.length; i++){
    let produtos=produtosFiltrados[i]



    listaProdutos.innerHTML +=
    "<div class='card'>"+
        "<h2>"+ produtos.nome+ "</h2>"+
        "<p class> categoria" +produtos.categoria +"</p>"+
        "<p class='preco'>R$" + produtos.preco.toFixed(2).replace(".", ',') +"</p>"+
    "</div>";
}                                                                                                                                                             
}

campoBusca.addEventListener("input", ()=>{
    mostrarProdutos()
})

ordenacao.addEventListener("change",()=>{
    mostrarProdutos()
})


//iniciando na tela , chamando 
mostrarProdutos();