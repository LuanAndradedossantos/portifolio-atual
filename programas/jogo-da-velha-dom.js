/*Essa linha de código é como dar uma ordem para o navegador: "Vá até a página e me traga todos os elementos que pertencem a uma determinada categoria." .querySelectorAll() (A ferramenta de busca)
É um dos métodos mais poderosos do JavaScript.query: Significa "consulta" ou "busca".Selector: Refere-se aos seletores de CSS.
All: Significa "Tudo" ou "Todos".O que ele faz: Ele não pega apenas um item; ele varre a página inteira e coloca todos os elementos que encontrar dentro de uma lista*/
const celulas = document.querySelectorAll('.celula');

let vezDoX = true;

document.getElementById("botaoReiniciar").addEventListener('click',iniciarJogo);

function iniciarJogo(){

    /* foeach vai varrer cada um dos elementos da variavel celulas que na verdade é uma lista e nessa lista contem cada um dos botões vou fazer isso para adicionar em cada botão o evento de click. dentro da chave da variavel celula vai ter um bloco de codigo que vai nos permitir manipular celula por celula*/
    celulas.forEach(celula =>{

        /*a propriedade textContent é o conteudo de texto do nosso botão*/
        celula.textContent = "";

        /*addEventListener é um evento de click e precisa ser dito oque ele vai fazer quando for clicado. o parametro a once:true vai ser utilizado para dizer quantas vezes ele vai poder executar essa ação o 'once' ta dizendo que ele so vai poder executar 1 vez..   o function na linha a baixo serviria para colocar o x ou a bola dentro dos botões*/
        celula.addEventListener('click',tratarClique, {once:true} );
    })
}   

function tratarClique(evento){
    /* o elemento fica armazenado no atributo target. textContent é o conteúdo de texto que ta dentro do botão vamos atribuir o valor X ou O ao textContent.  a '? é como se perguntasse se é a vezDoX. se for a vez do x ele vai passar para o textconter o X .  o ':' significa se não ele vai atribuir o 'O'*/
    evento.target.textContent = vezDoX ? "X" : "O";

    /*a forma da gente fazer com que fique trocando a vez do x entre verdadeiro e falso é a gente atribuir a vezdox a negação dela mesma atravez de '!vezDoX;*/
    vezDoX = !vezDoX;
}

iniciarJogo();