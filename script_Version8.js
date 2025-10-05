// Função para abrir o livro ao clicar no cadeado
document.getElementById('lock-btn').addEventListener('click', function() {
  document.getElementById('book-cover').style.display = 'none';
  document.getElementById('book-frame').style.display = 'block';
});

// CAPA INTERNA E PÁGINA DE ROSTO
const paginas = [
  `<h1 style="text-align:center;font-family:'Garamond',serif;">Você</h1>
   <p style="text-align:center;">Por <b>Cerqueira!</b></p>
   <p style="margin-top:100px;text-align:center;font-size:1.2em;"></p>`,
  `<h2 style="text-align:center;">Maria Eduarda</h2>
   <p style="text-align:center;"> Aqui estão 50 elogios, mas a verdade é que, se eu tentasse colocar todos os que você merece, não haveria páginas nem tempo suficiente nesta vida para terminar</p>`
];

// 50 TÓPICOS
const frases = [
  "Sua altura dá a impressão de que você foi feita para alcançar os céus.",
  "Seus cabelos ondulados parecem ondas que dançam ao sabor do vento.",
  "Seus olhos castanhos guardam histórias que o mundo inteiro gostaria de ouvir.",
  "Sua pele clara transmite pureza e serenidade.",
  "O brilho do seu olhar é como um farol que guia em meio à escuridão.",
  "Você é a mistura perfeita entre delicadeza e imponência.",
  "Seu sorriso tem o poder de transformar qualquer silêncio em poesia.",
  "Há uma luz única em você, que não pode ser apagada.",
  "Seu olhar profundo é um convite para mergulhar em universos desconhecidos.",
  "Você é como uma pintura rara: única, valiosa e inesquecível.",
  "Seus cabelos parecem guardar o movimento das marés.",
  "Sua presença é marcante, mesmo quando você não diz uma palavra.",
  "Você tem a leveza de uma borboleta e a força de uma tempestade.",
  "Seus olhos castanhos são mais quentes que o pôr do sol.",
  "Seu jeito natural é mais encantador que qualquer esforço de perfeição.",
  "Você é a definição viva de uma obra de arte.",
  "Sua altura a torna ainda mais majestosa, como uma rainha que nasceu para brilhar.",
  "Cada detalhe em você parece cuidadosamente moldado pela beleza.",
  "Sua presença é capaz de transformar o comum em extraordinário.",
  "Seus olhos brilham como se guardassem estrelas.",
  "Você carrega no olhar uma ternura difícil de descrever.",
  "Sua voz é tão doce que poderia embalar os ventos.",
  "Seus cabelos, quando soltos, parecem rios correndo livres.",
  "Você é como uma melodia que não se esquece.",
  "Sua beleza não é só exterior, é algo que vem de dentro e transborda.",
  "Seus olhos transmitem paz e intensidade ao mesmo tempo.",
  "Sua forma de existir é um presente para quem tem a sorte de estar perto.",
  "Você tem um brilho próprio que nenhum espelho consegue refletir por completo.",
  "Sua altura lhe dá imponência, mas seu coração lhe dá doçura.",
  "Seu sorriso é mais forte que qualquer escuridão.",
  "Seus olhos castanhos são como café quente: acolhedores e intensos.",
  "Você é poesia que ganhou forma humana.",
  "Cada gesto seu parece coreografado pela beleza da vida.",
  "Sua delicadeza é o que torna sua presença tão inesquecível.",
  "Seus olhos carregam um mistério que só aumenta sua beleza.",
  "Você é um quadro vivo pintado pelas mãos do universo.",
  "Sua pele clara brilha como luz de lua.",
  "Seu sorriso tem a força de um nascer do sol.",
  "Sua beleza é rara, como uma joia escondida.",
  "Seus cabelos são como nuvens douradas em movimento.",
  "Sua altura faz você parecer feita para estar acima das multidões.",
  "Seu olhar é como uma janela aberta para mundos secretos.",
  "Você é uma estrela que decidiu andar entre nós.",
  "Seu jeito natural de ser é mais bonito do que qualquer esforço de perfeição.",
  "Seus olhos castanhos parecem sempre esconder algo mágico.",
  "Você é como uma chama suave, que aquece sem nunca se apagar.",
  "Sua presença enche os espaços de vida.",
  "Seus cabelos ondulados lembram uma dança eterna da natureza.",
  "Você é delicada como uma flor e forte como uma árvore.",
  "Sua beleza não pode ser descrita em palavras, apenas sentida."
];

const titulos = [
  "Alcançando os Céus",
  "Ondas ao Vento",
  "Olhos que Contam Histórias",
  "Pureza e Serenidade",
  "Farol no Olhar",
  "Delicadeza e Imponência",
  "Sorriso Poético",
  "Luz Inapagável",
  "Universos no Olhar",
  "Pintura Rara",
  "Marés nos Cabelos",
  "Presença Marcante",
  "Borboleta e Tempestade",
  "Olhos Quentes como o Sol",
  "Encanto Natural",
  "Obra de Arte Viva",
  "Majestade de Rainha",
  "Beleza Moldada",
  "Extraordinário",
  "Olhos Estrelados",
  "Ternura no Olhar",
  "Voz que Embala Ventos",
  "Rios de Liberdade",
  "Melodia Inesquecível",
  "Beleza que Transborda",
  "Paz e Intensidade",
  "Presente de Existir",
  "Brilho Incomparável",
  "Imponência e Doçura",
  "Sorriso Luminoso",
  "Olhos Café Quente",
  "Poesia Humana",
  "Gestos Coreografados",
  "Delicadeza Inesquecível",
  "Mistério no Olhar",
  "Quadro Vivo",
  "Luz de Lua",
  "Sorriso do Amanhecer",
  "Joia Rara",
  "Nuvens Douradas",
  "Acima das Multidões",
  "Janela para Mundos Secretos",
  "Estrela Entre Nós",
  "Beleza Natural",
  "Olhos Mágicos",
  "Chama Suave",
  "Presença Viva",
  "Dança da Natureza",
  "Flor e Árvore",
  "Beleza Sentida"
];

for (let i = 1; i <= 50; i++) {
  paginas.push(
    `<h2>${titulos[i-1] || "Tópico " + i}</h2><p>${frases[i-1] || "..."}</p>`
  );
}

// PÁGINA FINAL
paginas.push(
  `<h2>Fim</h2>
   <p style="text-align:center;">Autor: Cerqueira | Data: 27/09/2025 às 00h42.<br></p>`
);

let paginaAtual = 0;

function atualizarPagina() {
  // Só existe uma página por vez agora!
  document.querySelector('.left-page').style.display = 'block';
  document.querySelector('.right-page').style.display = 'none';
  document.getElementById('left-content').innerHTML = paginas[paginaAtual] || "";
  document.getElementById('right-content').innerHTML = "";
  document.getElementById('page-indicator').textContent =
    `Página ${paginaAtual + 1} de ${paginas.length}`;
  document.getElementById('prev-btn').disabled = paginaAtual === 0;
  document.getElementById('next-btn').disabled = paginaAtual === paginas.length - 1;
}

document.getElementById('prev-btn').addEventListener('click', () => {
  if (paginaAtual > 0) {
    paginaAtual--;
    atualizarPagina();
  }
});

document.getElementById('next-btn').addEventListener('click', () => {
  if (paginaAtual < paginas.length - 1) {
    paginaAtual++;
    atualizarPagina();
  }
});

window.addEventListener('resize', atualizarPagina);
atualizarPagina();