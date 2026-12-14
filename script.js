
/* =====================================
   ATIVIDADE 1 - ALTERANDO O TITULO
===================================== */

const titulo = document.getElementById("titulo");
const botao = document.getElementById("botao");

function alterarTitulo() {

    titulo.textContent = "Estou aprendendo DOM!";

}

botao.addEventListener("click", alterarTitulo);


/* =====================================
   ATIVIDADE 2 - INVERTENDO AS CORES
===================================== */

const botaoVermelho = document.querySelector("#vermelho");
const botaoVerde = document.querySelector("#verde");

let vermelhoInvertido = false;
let verdeInvertido = false;

botaoVermelho.addEventListener("click", function() {

    if (vermelhoInvertido == false) {

        botaoVermelho.style.backgroundColor = "white";
        botaoVermelho.style.color = "red";

        vermelhoInvertido = true;

    } else {

        botaoVermelho.style.backgroundColor = "red";
        botaoVermelho.style.color = "white";

        vermelhoInvertido = false;

    }

});

botaoVerde.addEventListener("click", function() {

    if (verdeInvertido == false) {

        botaoVerde.style.backgroundColor = "white";
        botaoVerde.style.color = "green";

        verdeInvertido = true;

    } else {

        botaoVerde.style.backgroundColor = "green";
        botaoVerde.style.color = "white";

        verdeInvertido = false;

    }

});


/* =====================================
   ATIVIDADE 3 - NOME DO ALUNO
===================================== */

const campoNome = document.getElementById("nome");
const mostrar = document.getElementById("mostrar");
const limpar = document.getElementById("limpar");
const resultado = document.getElementById("resultado");

mostrar.addEventListener("click", function() {

    let nomeAluno = campoNome.value;

    resultado.textContent = "Aluno: " + nomeAluno;

});

limpar.addEventListener("click", function() {

    campoNome.value = "";
    resultado.textContent = "";

});


/* =====================================
   ATIVIDADE 4 - MOSTRAR E ESCONDER
===================================== */

const mensagem = document.getElementById("mensagem");
const botaoAlternar = document.getElementById("alternar");

let mensagemVisivel = true;

botaoAlternar.addEventListener("click", function() {

    if (mensagemVisivel == true) {

        mensagem.style.display = "none";

        botaoAlternar.textContent = "Mostrar";

        mensagemVisivel = false;

    } else {

        mensagem.style.display = "block";

        botaoAlternar.textContent = "Esconder";

        mensagemVisivel = true;

    }

});


/* =====================================
   ATIVIDADE 5 - CONTADOR DE CLIQUES
===================================== */

const numero = document.getElementById("numero");
const adicionar = document.getElementById("adicionar");
const zerar = document.getElementById("zerar");

let contador = 0;

adicionar.addEventListener("click", function() {

    contador++;

    numero.textContent = contador;

});

zerar.addEventListener("click", function() {

    contador = 0;

    numero.textContent = contador;

});


/* =====================================
   ATIVIDADE 6 - PAINEL DE CORES
===================================== */

const caixa = document.getElementById("caixa");
const statusCor = document.getElementById("status");

const botaoAzul = document.getElementById("azul");
const botaoVerdePainel = document.getElementById("verdePainel");
const botaoVermelhoPainel = document.getElementById("vermelhoPainel");
const botaoRestaurar = document.getElementById("restaurar");

botaoAzul.addEventListener("click", function() {

    caixa.style.backgroundColor = "blue";

    statusCor.textContent = "Cor selecionada: Azul";

});

botaoVerdePainel.addEventListener("click", function() {

    caixa.style.backgroundColor = "green";

    statusCor.textContent = "Cor selecionada: Verde";

});

botaoVermelhoPainel.addEventListener("click", function() {

    caixa.style.backgroundColor = "red";

    statusCor.textContent = "Cor selecionada: Vermelho";

});

botaoRestaurar.addEventListener("click", function() {

    caixa.style.backgroundColor = "gray";

    statusCor.textContent = "Nenhuma cor selecionada";

});


/* =====================================
   ATIVIDADE 7 - PAINEL DA MAQUINA
===================================== */

const statusMaquina = document.getElementById("statusMaquina");
const indicador = document.getElementById("indicador");

const botaoLigar = document.getElementById("ligar");
const botaoDesligar = document.getElementById("desligar");
const botaoAlternarMaquina = document.getElementById("alternarMaquina");

let maquinaLigada = false;

// Funcao para ligar a maquina
function ligarMaquina() {

    maquinaLigada = true;

    indicador.style.backgroundColor = "green";

    statusMaquina.textContent = "MÁQUINA LIGADA";

}

// Funcao para desligar a maquina
function desligarMaquina() {

    maquinaLigada = false;

    indicador.style.backgroundColor = "red";

    statusMaquina.textContent = "MÁQUINA DESLIGADA";

}

// Botao ligar
botaoLigar.addEventListener("click", ligarMaquina);

// Botao desligar
botaoDesligar.addEventListener("click", desligarMaquina);

// Botao alternar
botaoAlternarMaquina.addEventListener("click", function() {

    if (maquinaLigada == false) {

        ligarMaquina();

    } else {

        desligarMaquina();

    }

});
