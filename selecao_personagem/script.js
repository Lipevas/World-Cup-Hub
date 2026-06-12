var continentes = {
 
  sul: {
    nome: "América do Sul",
    jogador: "Lionel Messi",
    titulos: "10",
    participacoes: "252",
    paises: "5",
    pais_vitorioso: { bandeira: "🇧🇷", nome: "Brasil", descricao: "5× Campeão Mundial — O maior de todos" },
    jogadores: [
      { icone: "⭐", nome: "Pelé", detalhe: "Brasil · 3 títulos (1958, 62, 70)" },
      { icone: "🐐", nome: "Lionel Messi", detalhe: "Argentina · Campeão 2022" },
      { icone: "✋", nome: "Diego Maradona", detalhe: "Argentina · Campeão 1986" },
      { icone: "🦷", nome: "Ronaldo Fenômeno", detalhe: "Brasil · Artilheiro 2002" },
      { icone: "🎭", nome: "Neymar Jr.", detalhe: "Brasil · Semifinal 2014" },
      { icone: "🏆", nome: "Zico", detalhe: "Brasil · Melhor do Mundo 81/83" }
    ],
    historia: "A América do Sul é o continente mais vitorioso da Copa do Mundo. O Brasil lidera com 5 títulos e é o único país a ter participado de todas as edições. Argentina, Uruguai e a história de Pelé, Messi e Maradona fazem desta região a maior potência do futebol mundial."
  },
 
  europa: {
    nome: "Europa",
    jogador: "Cristiano Ronaldo",
    titulos: "13",
    participacoes: "438",
    paises: "12",
    pais_vitorioso: { bandeira: "🇩🇪", nome: "Alemanha", descricao: "4× Campeã Mundial · França 3× Campeã" },
    jogadores: [
      { icone: "🎯", nome: "Cristiano Ronaldo", detalhe: "Portugal · 5× Bola de Ouro" },
      { icone: "🌟", nome: "Zinedine Zidane", detalhe: "França · Campeão 1998" },
      { icone: "⚡", nome: "Kylian Mbappé", detalhe: "França · Artilheiro 2022" },
      { icone: "🎪", nome: "Andrés Iniesta", detalhe: "Espanha · Gol na final 2010" },
      { icone: "👑", nome: "Beckenbauer", detalhe: "Alemanha · Jogador e técnico campeão" },
      { icone: "🔥", nome: "Ronaldo (o gordo)", detalhe: "Ídolo do continente" }
    ],
    historia: "A Europa domina o cenário global com 13 títulos mundiais entre Alemanha (4), Itália (4), França (2), Espanha, Inglaterra e outros. O continente apresenta o maior número de países participantes e campeões diferentes, demonstrando a profundidade do futebol europeu."
  },
 
  africa: {
    nome: "África",
    jogador: "Mohamed Salah",
    titulos: "0",
    participacoes: "87",
    paises: "5",
    pais_vitorioso: { bandeira: "🇲🇦", nome: "Marrocos", descricao: "Semifinal 2022 — Primeiro africano a chegar tão longe" },
    jogadores: [
      { icone: "⚡", nome: "Mohamed Salah", detalhe: "Egito · Rei dos artilheiros" },
      { icone: "🦅", nome: "Achraf Hakimi", detalhe: "Marrocos · Herói das quartas 2022" },
      { icone: "🔥", nome: "Didier Drogba", detalhe: "Costa do Marfim · Ídolo africano" },
      { icone: "🎯", nome: "Samuel Eto'o", detalhe: "Camarões · Maior goleador africano" },
      { icone: "🌍", nome: "Roger Milla", detalhe: "Camarões · Copa 1990 e 1994" },
      { icone: "👑", nome: "Yaya Touré", detalhe: "Costa do Marfim · Melhor da África" }
    ],
    historia: "A África ainda não conquistou um título mundial, mas sua jornada é de superação constante. Em 2022, Marrocos chegou às semifinais, tornando-se a primeira seleção africana a ir tão longe. A Copa de 2010 na África do Sul foi o maior evento esportivo do continente."
  },
 
  asia: {
    nome: "Ásia",
    jogador: "Son Heung-min",
    titulos: "0",
    participacoes: "73",
    paises: "5",
    pais_vitorioso: { bandeira: "🇰🇷", nome: "Coreia do Sul", descricao: "4º Lugar na Copa de 2002 (sede)" },
    jogadores: [
      { icone: "🚀", nome: "Son Heung-min", detalhe: "Coreia do Sul · Artilheiro EPL" },
      { icone: "🌸", nome: "Park Ji-sung", detalhe: "Coreia do Sul · Herói de 2002" },
      { icone: "🎯", nome: "Ali Daei", detalhe: "Irã · Ex-maior artilheiro mundial" },
      { icone: "⚡", nome: "Hidetoshi Nakata", detalhe: "Japão · Melhor da Ásia 97/98" },
      { icone: "🦅", nome: "Shuichi Gonda", detalhe: "Japão · Herói nas quartas 2022" },
      { icone: "🌟", nome: "Cha Bum-kun", detalhe: "Coreia do Sul · Lenda asiática" }
    ],
    historia: "A Ásia avançou muito ao longo dos anos. O ponto alto foi a Copa de 2002, co-sediada por Japão e Coreia do Sul, quando os coreanos chegaram às semifinais de forma surpreendente. Em 2022, o Japão eliminou Alemanha e Espanha na fase de grupos."
  },
 
  norte: {
    nome: "América do Norte",
    jogador: "Alphonso Davies",
    titulos: "0",
    participacoes: "61",
    paises: "4",
    pais_vitorioso: { bandeira: "🇲🇽", nome: "México", descricao: "2× Quartas de final · Maior da CONCACAF" },
    jogadores: [
      { icone: "🦅", nome: "Alphonso Davies", detalhe: "Canadá · Bayern Munich" },
      { icone: "⭐", nome: "Clint Dempsey", detalhe: "EUA · Maior artilheiro americano" },
      { icone: "🔥", nome: "Cuauhtémoc Blanco", detalhe: "México · Ícone da Copa 2002" },
      { icone: "🎯", nome: "Landon Donovan", detalhe: "EUA · Recordista em Copas" },
      { icone: "🌟", nome: "Hugo Sanchez", detalhe: "México · Melhor da CONCACAF" },
      { icone: "🇺🇸", nome: "Christian Pulisic", detalhe: "EUA · Nova geração americana" }
    ],
    historia: "A CONCACAF tem evoluído muito. O México é historicamente o mais forte, com duas quartas de final. Os EUA surpreenderam em 2002. Com a Copa de 2026 sendo co-sediada por EUA, México e Canadá, a região vive seu momento mais esperado na história."
  }
 
};
 
// ---- FUNÇÃO QUE ABRE O MODAL ----
function abrirModal(chave) {
  var dados = continentes[chave];
 
  // Monta a lista de jogadores em HTML
  var jogadoresHTML = "";
  for (var i = 0; i < dados.jogadores.length; i++) {
    var j = dados.jogadores[i];
    jogadoresHTML += "<li>";
    jogadoresHTML += "<span class='icone'>" + j.icone + "</span>";
    jogadoresHTML += "<div><div class='nome'>" + j.nome + "</div><div class='detalhe'>" + j.detalhe + "</div></div>";
    jogadoresHTML += "</li>";
  }
 
  // Coloca o conteúdo dentro do modal
  document.getElementById("modal-conteudo").innerHTML =
    "<h2>" + dados.nome + "</h2>" +
    "<p class='pais-destaque'>Representado por: " + dados.jogador + "</p>" +
 
    "<div class='modal-stats'>" +
      "<div class='modal-stat'><strong>" + dados.titulos + "</strong><span>Títulos</span></div>" +
      "<div class='modal-stat'><strong>" + dados.participacoes + "</strong><span>Participações</span></div>" +
      "<div class='modal-stat'><strong>" + dados.paises + "</strong><span>Países</span></div>" +
    "</div>" +
 
    "<p class='modal-secao-titulo'>País Mais Vitorioso</p>" +
    "<div class='pais-box'>" +
      "<span class='bandeira'>" + dados.pais_vitorioso.bandeira + "</span>" +
      "<div><h3>" + dados.pais_vitorioso.nome + "</h3><p>" + dados.pais_vitorioso.descricao + "</p></div>" +
    "</div>" +
 
    "<p class='modal-secao-titulo'>Grandes Jogadores</p>" +
    "<ul class='jogadores-lista'>" + jogadoresHTML + "</ul>" +
 
    "<p class='modal-secao-titulo'>História no Torneio</p>" +
    "<p class='historia-texto'>" + dados.historia + "</p>";
 
  // Mostra o modal
  document.getElementById("modal").classList.add("ativo");
}
 
// ---- FUNÇÃO QUE FECHA O MODAL ----
function fecharModal(evento) {
  // Se clicou no fundo escuro (e não na caixa branca), fecha
  if (evento && evento.target !== document.getElementById("modal")) {
    return;
  }
  document.getElementById("modal").classList.remove("ativo");
}
 
// Fecha o modal com a tecla ESC
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    document.getElementById("modal").classList.remove("ativo");
  }
});
 
// ---- ANIMAÇÃO DOS NÚMEROS ----
// Faz os números contarem do zero até o valor final
function animarNumero(elemento, valorFinal, duracao) {
  var inicio = 0;
  var incremento = valorFinal / (duracao / 16); // ~60fps
 
  var intervalo = setInterval(function() {
    inicio += incremento;
    if (inicio >= valorFinal) {
      inicio = valorFinal;
      clearInterval(intervalo);
    }
    elemento.textContent = Math.floor(inicio);
  }, 16);
}
 
// Só anima quando o usuário rola até a seção de números
var numerosAnimados = false;
 
window.addEventListener("scroll", function() {
  var secao = document.getElementById("numeros");
  var posicao = secao.getBoundingClientRect().top;
 
  // Se a seção apareceu na tela e ainda não animou
  if (posicao < window.innerHeight - 100 && !numerosAnimados) {
    numerosAnimados = true;
    animarNumero(document.getElementById("n1"), 22, 1500);
    animarNumero(document.getElementById("n2"), 2788, 1500);
    animarNumero(document.getElementById("n3"), 9, 1500);
    animarNumero(document.getElementById("n4"), 5, 1500);
  }
});