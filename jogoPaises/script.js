const perguntas = [

{
    fase: "Fase de Grupos",
    imagemInicial: "img/grupos.webp",
    imagemSucesso: "img/grupos_vitoria.jpg",
    imagemFracasso: "img/grupos_derrota.jpg",

    pergunta: "O adversário começou pressionando. O que fazer?",

    op1: "Reforçar a defesa",
    op2: "Atacar sem organização",

    correta: 1,

    sucesso: "A defesa segurou a pressão e o Brasil venceu!",
    fracasso: "O time ficou exposto e sofreu um gol."
},

{
    fase: "Oitavas de Final",
    imagemInicial: "img/oitavas.jpg",
    imagemSucesso: "img/oitavas_vitoria.webp",
    imagemFracasso: "img/oitavas_derrota.webp",

    pergunta: "Quem deve cobrar o pênalti decisivo?",

    op1: "Artilheiro",
    op2: "Zagueiro",

    correta: 1,

    sucesso: "O artilheiro converteu a cobrança!",
    fracasso: "O zagueiro perdeu o pênalti."
},

{
    fase: "Quartas de Final",
    imagemInicial: "img/quartas.webp",
    imagemSucesso: "img/quartas_vitoria.webp",
    imagemFracasso: "img/quartas_derrota.webp",

    pergunta: "O time está nervoso.",

    op1: "Cobrar ainda mais",
    op2: "Motivar os atletas",

    correta: 2,

    sucesso: "O grupo ganhou confiança.",
    fracasso: "O elenco ficou abalado."
},

{
    fase: "Semifinal",
    imagemInicial: "img/semi.jpg",
    imagemSucesso: "img/semi_vitoria.jpg",
    imagemFracasso: "img/semi_derrota.webp",

    pergunta: "Faltam 10 minutos para acabar.",

    op1: "Substituição ofensiva",
    op2: "Retirar atacantes",

    correta: 1,

    sucesso: "O atacante entrou e marcou!",
    fracasso: "O Brasil perdeu força ofensiva."
},

{
    fase: "Final",
    imagemInicial: "img/final.jpg",
    imagemSucesso: "img/final_vitoria.jpg",
    imagemFracasso: "img/final_derrota.jpg",

    pergunta: "Último lance da Copa.",

    op1: "Esperar os pênaltis",
    op2: "Buscar o gol",

    correta: 2,

    sucesso: "Gol do Brasil!",
    fracasso: "O adversário aproveitou o contra-ataque."
}

];

//----------------------------------------------------------------------------------------------------------------------------------------

let indiceAtual = 0;
let pontos = 0;

let tempo = 10;
let intervalo;

//----------------------------------------------------------------------------------------------------------------------------------------

let tecnico = "";

function iniciarJogo(){

    tecnico =
    document.getElementById("nomeTecnico").value;

    if(tecnico === ""){
        tecnico = "Professor";
    }

    document.getElementById("inicio").style.display =
    "none";

    document.getElementById("jogo").style.display =
    "block";

    carregarPergunta();
}

//----------------------------------------------------------------------------------------------------------------------------------------

function carregarPergunta(){

    const atual = perguntas[indiceAtual];

    document.getElementById("faseAtual").innerHTML =
    atual.fase;

    document.getElementById("imagemPartida").src =
    atual.imagemInicial;

    document.getElementById("narrador").innerHTML =
    `🎙️ Técnico ${tecnico}, o Brasil precisa da sua decisão!`;

    document.getElementById("pergunta").innerHTML =
    atual.pergunta;

    document.getElementById("resultadoJogada").innerHTML =
    "";

    document.getElementById("btn1").innerHTML =
    atual.op1;

    document.getElementById("btn2").innerHTML =
    atual.op2;

    document.getElementById("btn1").onclick =
    () => escolher(1);

    document.getElementById("btn2").onclick =
    () => escolher(2);

    atualizarBarra();
    iniciarTimer();
}

//----------------------------------------------------------------------------------------------------------------------------------------

function iniciarTimer(){

    tempo = 10;

    document.getElementById("timer").innerHTML =
    "⏳ " + tempo;

    clearInterval(intervalo);

    intervalo = setInterval(() => {

        tempo--;

        document.getElementById("timer").innerHTML =
        "⏳ " + tempo;

        if(tempo <= 0){

            clearInterval(intervalo);

            document.getElementById("resultadoJogada").innerHTML =
            "Tempo esgotado!";

            setTimeout(() => {

                indiceAtual++;

                if(indiceAtual < perguntas.length){
                    carregarPergunta();
                }
                else{
                    finalizarJogo();
                }

            }, 1500);
        }

    },1000);
}

//----------------------------------------------------------------------------------------------------------------------------------------

function escolher(opcao){

    clearInterval(intervalo);

    const atual = perguntas[indiceAtual];

    if(opcao === atual.correta){

        pontos++;

        document.getElementById("imagemPartida").src =
        atual.imagemSucesso;

        document.getElementById("narrador").innerHTML =
        "🎙️ GOOOOOOL DO BRASIL! Excelente decisão!";

    }else{

        document.getElementById("imagemPartida").src =
        atual.imagemFracasso;

        document.getElementById("narrador").innerHTML =
        "🎙️ Que pena! O Brasil sofreu com essa decisão.";
    }

    document.getElementById("pontuacao").innerHTML =
    "Pontos: " + pontos;

    atualizarPlacar();

    setTimeout(() => {

        indiceAtual++;

        if(indiceAtual < perguntas.length){

            carregarPergunta();

        }else{

            finalizarJogo();
        }

    },2000);
}

//----------------------------------------------------------------------------------------------------------------------------------------

function atualizarBarra(){

    let porcentagem =
    (indiceAtual / perguntas.length) * 100;

    document.getElementById("progresso").style.width =
    porcentagem + "%";
}

//----------------------------------------------------------------------------------------------------------------------------------------

function atualizarPlacar(){

    let estrelas = "";

    for(let i = 0; i < pontos; i++){

        estrelas += "⭐";
    }

    document.getElementById("placarVisual").innerHTML =
    "Brasil " + estrelas;
}

//----------------------------------------------------------------------------------------------------------------------------------------

function finalizarJogo(){

    clearInterval(intervalo);

    document.getElementById("progresso").style.width =
    "100%";

    let mensagem = "";

    if(pontos <= 2){

        mensagem =
        "❌ Eliminado da Copa do Mundo.";

        document.getElementById("imagemPartida").src =
        "img/eliminado.webp";

        document.getElementById("narrador").innerHTML =
        "🎙️ A Seleção Brasileira está fora da Copa.";
    
    }else if(pontos <= 4){

        mensagem =
        "🥈 O Brasil chegou à final mas ficou com o vice-campeonato.";

        document.getElementById("imagemPartida").src =
        "img/vice.jpg";

        document.getElementById("narrador").innerHTML =
        "🎙️ Foi uma grande campanha, mas o título escapou.";

    }else{

        mensagem =
        "🏆 HEXACAMPEÃO! O Brasil conquistou a Copa do Mundo!";

        document.getElementById("imagemPartida").src =
        "img/hexa.png";

        document.getElementById("narrador").innerHTML =
        "🎙️ GOOOOOOL! O BRASIL É HEXACAMPEÃO DO MUNDO!";
    }

    let recorde =
    localStorage.getItem("recorde") || 0;

    if(pontos > recorde){

        localStorage.setItem("recorde", pontos);

        recorde = pontos;
    }

    document.getElementById("faseAtual").innerHTML =
    "Fim da Competição";

    document.getElementById("pergunta").innerHTML =
    mensagem;

    document.getElementById("resultadoJogada").innerHTML =
    `🏅 Recorde: ${recorde} pontos`;

    document.getElementById("opcoes").innerHTML =
    `
        <button onclick="reiniciar()">
            Jogar Novamente
        </button>
    `;
}

//----------------------------------------------------------------------------------------------------------------------------------------

function reiniciar(){

    indiceAtual = 0;
    pontos = 0;

    document.getElementById("pontuacao").innerHTML =
    "Pontos: 0";

    document.getElementById("placarVisual").innerHTML =
    "";

    document.getElementById("imagemPartida").style.display =
    "block";

    document.getElementById("opcoes").innerHTML =
    `
        <button id="btn1"></button>
        <button id="btn2"></button>
    `;

    document.getElementById("narrador").innerHTML = "";

    document.getElementById("placarVisual").innerHTML =
    "Brasil";

    carregarPergunta();
}