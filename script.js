// Elementos principais
const player = document.querySelector('.player');
const dialogBox = document.querySelector('.dialog-box');
const portrait = document.querySelector('.portrait');
const nomeDialogo = document.querySelector('.dialog-name');
const textoDialogo = document.querySelector('.dialog-text');
const bg = document.querySelector('.background');
const teleporte10 = document.getElementById("teleporteFase10");
const scoreBox = document.getElementById("hud-pontuacao");
const npc1 = document.getElementById("npc1");
const npc2 = document.getElementById("npc2");
 
scoreBox.classList.add("hidden");
 
// Pré-carregamento de imagens essenciais
const imagensParaCarregar = [
    "imagens/sprite1.png",
    "imagens/sprite2.png",
    "imagens/personagem_andando.gif",
    "imagens/background1.png",
    "imagens/npc1.png"
];
 
imagensParaCarregar.forEach(src => {
    const img = new Image();
    img.src = src;
});
 
 
// BANCO DE PERGUNTAS
const bancoPerguntasNPC1 = [
    {
        pergunta: "Por que incêndios na Amazônia podem continuar mesmo após a chuva?",
        alternativas: ["Porque o solo é inflamável", "Porque a floresta úmida retém brasa em troncos e raízes secas", "Porque a chuva aumenta a temperatura"],
        correta: 1
    },
    {
        pergunta: "Qual desses animais é encontrado somente na floresta amazônicssa?",
        alternativas: ["Boto-cor-de-rosa", "Onça-pintada", "Sucuri-verde"],
        correta: 0
    },
    {
        pergunta: "Por que não devemos arrancar musgos e líquens de árvores?",
        alternativas: ["Matam a planta instantaneamente", "São tóxicos", "Ajudam a indicar a qualidade do ar"],
        correta: 2
    },
    {
        pergunta: "Por que limpar o solado do sapato antes de entrar em uma trilha ajuda?",
        alternativas: ["Impede que fungos e pragas de outras regiões contaminem a floresta", "Evita escorregar", "Impede novos cheiros que podem atrair animais selvagens"],
        correta: 0
    },
    {
        pergunta: "Qual dessas frutas é nativa da floresta amazônica?",
        alternativas: ["Manga", "Açaí", "Kiwi"],
        correta: 1
    },
    {
        pergunta: "Por que deixar folhas secas em jardins pode ser benéfico?",
        alternativas: ["Aumentam a temperatura do solo", "Atraem animais silvestres para um local seguro", "Formam abrigo e alimento para insetos polinizadores"],
        correta: 2
    },
    {
        pergunta: "Qual hábito doméstico ajuda a reduzir microplásticos nos rios?",
        alternativas: ["Lavar roupas com filtro de fibras", "Usar sabão vegetal", "Deixar roupas de molho desde o dia anterior"],
        correta: 0
    },
    {
        pergunta: "Qual desses animais está em risco de extinção?",
        alternativas: ["Tamanduá-mirim", "Gavião-real-da-mata", "Arara-canindé"],
        correta: 1
    },
    {
        pergunta: "Qual atitude evita atrair animais para áreas urbanas e causar desequilíbrios?",
        alternativas: ["Evitar plantar árvores frutíferas", "Colocar avisos", "Fechar bem as lixeiras"],
        correta: 2
    },
    {
        pergunta: "Qual hábito reduz o consumo invisível de água?",
        alternativas: ["Usar duas toalhas por banho", "Comprar menos roupas", "Comprar mais tecidos sintéticos"],
        correta: 1
    },
    {
        pergunta: "O que realmente protege polinizadores em casa?",
        alternativas: ["Evitar pesticidas no quintal", "Spray com cheiro de flores no quintal", "Ligar luzes externas a noite"],
        correta: 0
    },
    {
        pergunta: "Qual escolha de planta ajuda mais o meio ambiente em jardins urbanos?",
        alternativas: ["Usar só flores importadas", "Usar plantas de plástico", "Usar espécies nativas"],
        correta: 2
    },
    {
        pergunta: "Qual cuidado evita incêndios em áreas naturais?",
        alternativas: ["Nunca acender fogueiras, independente do local", "Nunca soltar balões, independente do local", "Nunca acender fósforos, independente do local"],
        correta: 1
    },
     {
        pergunta: "O que ajuda a diminuir o lixo orgânico enviado a aterros?",
        alternativas: ["Usar sacolas ecológicas para guarda-lo", "Limpar o lixo", "Fazer compostagem caseira"],
        correta: 2
    },
     {
        pergunta: "O que você deve fazer com uma pilha usada?",
        alternativas: ["Queimar", "Reciclar em ponto específico", "Jogar no lixo comum"],
        correta: 1
    },
     {
        pergunta: "Por que comprar madeira com certificação é melhor?",
        alternativas: ["Por que ajuda os animais a se localizarem", "Porque dura mais", "Porque garante origem legal"],
        correta: 2
    },
    {
        pergunta: "Por que preferir produtos locais ajuda o ambiente?",
        alternativas: ["Reduz transporte e poluição", "É sempre livre de agrotóxicos", "É mais saudável para consumo"],
        correta: 0
    },
    {
        pergunta: "Qual inseto é essencial para a polinização na Mata Atlântica?",
        alternativas: ["Libélula-rainha", "Borboleta lilás", "Abelha nativa"],
        correta: 2
    },
    {
        pergunta: "Qual desses animais costuma ser ameaçado pela caça ilegal no Brasil?",
        alternativas: ["Onça-parda", "Lebre-europeia", "Jaguatirica"],
        correta: 0
    },
    {
        pergunta: "Qual espécie sofre risco por causa da destruição do seu habitat na Mata Atlântica?",
        alternativas: ["Panda", "Tamanduá-Bandeira", "Mico-leão-dourado"],
        correta: 2
    },
 
 
];
 
// Estado do jogo
let playerX = 500;
let podeFalar = false;
let faseAtual = 1;
let pontuacao = 0;
let isOnGround = false;
let pontuacaoMapa = 0;
let finalAtivado = false;
let modoQuiz = false;            // bloqueia jogo durante quiz
let faseAnteriorDoQuiz = null;  // retorno após o quiz
 
// QUIZ
class Quiz {
    constructor(perguntasBase) {
        this.perguntasBase = perguntasBase;
 
        this.perguntas = [];
        this.perguntaAtual = 0;
        this.timer = null;
        this.pontuacao = 0;
    }
 
    iniciar() {
        modoQuiz = true; // bloqueia movimentação e input do jogo
 
        this.perguntas = [...this.perguntasBase];
        embaralhar(this.perguntas);
        this.perguntas = this.perguntas.slice(0, 5); // limita quantidade por tentativa
 
        this.perguntaAtual = 0;
        this.pontuacao = 0;
 
        this.mostrarPergunta();
    }
 
    mostrarPergunta() {
        dialogBox.classList.remove("hidden");
        nomeDialogo.style.display = "none"; // quiz não exibe nome de NPC
 
        const p = this.perguntas[this.perguntaAtual];
 
        let html = `<p>${p.pergunta}</p><br>`;
        p.alternativas.forEach((alt, i) => {
            html += `<button class="alt-btn" onclick="quiz.responder(${i})">${alt}</button><br>`;
        });
 
        textoDialogo.innerHTML = html;
        this.iniciarTimer();
    }
 
    responder(indice) {
        clearTimeout(this.timer); // evita múltiplas respostas
 
        const p = this.perguntas[this.perguntaAtual];
 
        if (indice === -1) {
            textoDialogo.textContent = respostasQuiz.tempo;
            this.pontuacao -= 10;
        } else if (indice === p.correta) {
            textoDialogo.textContent = respostasQuiz.acertos[this.perguntaAtual];
            this.pontuacao += 50;
        } else {
            textoDialogo.textContent = respostasQuiz.erros[this.perguntaAtual];
            this.pontuacao -= 20;
        }
 
        this.perguntaAtual++;
 
        setTimeout(() => {
            if (this.perguntaAtual >= this.perguntas.length) {
                this.finalizar();
            } else {
                this.mostrarPergunta();
            }
        }, 1200);
    }
 
    iniciarTimer() {
        this.timer = setTimeout(() => {
            this.responder(-1); // resposta automática por tempo
        }, 25000);
    }
 
    finalizar() {
        modoQuiz = false;
 
        pontuacaoMapa += this.pontuacao; // acumula pontuação do quiz
        pontuacao = pontuacaoMapa;
        atualizarPontuacao();
 
        finalizarQuiz(); // delega transição para o fluxo principal
    }
}
// Diálogos finais do quiz
const dialogoFinalQuiz = {
    perfeito: [
        { nome: "Curupira", texto: "Boa! Não duvidei nem por um momento! Acertou todas!", imagem: "imagens/Curupira6.png" },
        { nome: "Curupira", texto: "Agora, deixe-nos passar por favor", imagem: "imagens/Curupira7.png" }
    ],
 
    medio: [
        { nome: "Curupira", texto: "Não acertou tudo, mas mandou bem", imagem: "imagens/Curupira2.png" },
        { nome: "Curupira", texto: "Agora, deixe-nos passar por favor", imagem: "imagens/Curupira1.png" }
    ],
 
    ruim: [
        { nome: "Curupira", texto: "Hmm… você ainda precisa estudar um pouco", imagem: "imagens/Curupira4.png" },
        { nome: "Curupira", texto: "...Preocupante, mas ainda acredito em você! Por favor, deixe-nos passar..", imagem: "imagens/Curupira8.png" }
    ]
};
// Embaralha perguntas do quiz
function embaralhar(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
// Respostas padrão do quiz
const respostasQuiz = {
    acertos: [
        "...Ok, você acertou",
        "Mandou bem!",
        "Você acertou!",
        "Nossa! Acertou!",
        "...Ok, você acertou"
    ],
    erros: [
        "Ops! Não foi dessa vez.",
        "Quase! Mas essa você errou.",
        "Errou…",
        "Acertou! Só que não...",
        "Você errou!"
    ],
    tempo: "O tempo acabou!"
};
// Finalização do quiz e transição para diálogo
function finalizarQuiz() {
    modoQuiz = false;
 
    let blocoFinal;
 
    if (quiz.pontuacao >= 250) {
        blocoFinal = dialogoFinalQuiz.perfeito;
    } else if (quiz.pontuacao >= 75) {
        blocoFinal = dialogoFinalQuiz.medio;
    } else {
        blocoFinal = dialogoFinalQuiz.ruim;
    }
 
    faseAnteriorDoQuiz = faseAtual;
    dialogos["finalQuiz"] = blocoFinal;
    faseAtual = "finalQuiz";
 
    dialogoManager.iniciar(dialogos["finalQuiz"], "finalQuiz");
}
 
// ÁUDIO
class AudioManager {
    constructor() {
        this.audios = {};
    }
 
    adicionar(nome, audio) {
        this.audios[nome] = audio;
    }
 
    play(nome, reset = false) {
        const a = this.audios[nome];
        if (!a) return;
        try { if (reset) a.currentTime = 0; a.play(); } catch (e) {}
    }
 
    pause(nome, reset = false) {
        const a = this.audios[nome];
        if (!a) return;
        try { a.pause(); if (reset) a.currentTime = 0; } catch (e) {}
    }
 
    pauseTodos(reset = false) {
        Object.values(this.audios).forEach(a => {
            try { a.pause(); if (reset) a.currentTime = 0; } catch (e) {}
        });
    }
}
// Instância global do gerenciador de áudio
const audioManager = new AudioManager();
const quiz = new Quiz(bancoPerguntasNPC1);
// Músicas principais
const musicaFinalBom = new Audio("sounds/ambiente/Theme1.mp3");
const musicaFinalRuim = new Audio("sounds/ambiente/Vazio.mp3");
const musicaGlobal = new Audio("sounds/ambiente/ForestExpl1.mp3");
musicaGlobal.volume = 0.6;
musicaGlobal.loop = true;
const menuMusic = new Audio("sounds/ambiente/Theme1.mp3");
menuMusic.volume = 0.5;
menuMusic.loop = true;
// Sons de ambiente por fase
const musicaAmbiente = new Audio();
const somAmbienteExtra = new Audio();
musicaAmbiente.loop = true;
somAmbienteExtra.loop = true;
musicaAmbiente.volume = 0.4;
somAmbienteExtra.volume = 0.4;
// Configuração sonora das fases
const sonsPorFase = {
    1: { musica: "sounds/ambiente/FlorestExpl1.mp3", extra: "sounds/ambiente/Forest1.mp3" },
    2: { extra: "sounds/ambiente/Forest1.mp3" },
    3: { extra: "sounds/ambiente/Forest2Night.mp3" },
    4: { musica: "sounds/ambiente/Waterfall.mp3" },
    5: { musica: "sounds/ambiente/River.mp3", extra: "sounds/ambiente/Forest1.mp3" },
    6: { extra: "sounds/ambiente/Forest1.mp3" },
    10: { extra: "sounds/ambiente/Forest3Dawn.mp3" }
};
 
let faseTocando = null;
 
function tocarSomDaFase(fase) {
    if (faseTocando === fase) return;
    faseTocando = fase;
 
    const pacote = sonsPorFase[fase];
    if (!pacote) return;
 
    audioManager.pause("ambiente", true);
    audioManager.pause("extra", true);
 
    if (pacote.musica) {
        musicaAmbiente.src = pacote.musica;
        audioManager.play("ambiente");
    }
 
    if (pacote.extra) {
        somAmbienteExtra.src = pacote.extra;
        audioManager.play("extra");
    }
}
// Sons de efeito
const sfx = {
    pulo: new Audio("sounds/sfx/Jump5.mp3"),
    passo: new Audio("sounds/sfx/Passos2.mp3"),
    dialogo: new Audio("sounds/sfx/Dialogo.mp3")
};
sfx.pulo.volume = 0.5;
sfx.passo.volume = 0.9;
sfx.dialogo.volume = 0.5;
// Controle de repetição dos passos
let lastFootstepTime = 0;
const footstepInterval = 250;
 
function updateFootstepSound() {
    const agora = Date.now();
 
    if (isOnGround && !isJumping && (keys.right || keys.left)) {
        if (agora - lastFootstepTime > footstepInterval) {
            audioManager.play("passo", true);
            lastFootstepTime = agora;
        }
    }
}
// Registro centralizado dos áudios(lindo)
[
    ["finalBom", musicaFinalBom],
    ["finalRuim", musicaFinalRuim],
    ["global", musicaGlobal],
    ["menu", menuMusic],
    ["ambiente", musicaAmbiente],
    ["extra", somAmbienteExtra],
    ["dialogo", sfx.dialogo],
    ["pulo", sfx.pulo],
    ["passo", sfx.passo]
].forEach(([nome, audio]) => audioManager.adicionar(nome, audio));
 
audioManager.play("menu", true);
 
// DIÁLOGO
class Dialogo {
    constructor(audioManager) {
        this.bloco = [];
        this.indice = 0;
        this.ativo = false;
        this.fase = null;
        this.audioManager = audioManager;
    }
    iniciar(bloco, fase) {
        this.bloco = bloco;
        this.fase = fase;
        this.indice = 0;
        this.ativo = true;
        this.mostrar();
    }
    mostrar() {
        if (!this.ativo) return;
 
        const d = this.bloco[this.indice];
 
        nomeDialogo.textContent = d.nome;
        textoDialogo.textContent = d.texto;
        portrait.src = d.imagem;
 
        dialogBox.classList.remove("hidden");
        portrait.classList.remove("ativo");
        setTimeout(() => portrait.classList.add("ativo"), 10);
 
        this.audioManager.play("dialogo", true);
    }
    avancar() {
        if (!this.ativo) return;
 
        this.indice++;
 
        if (this.indice >= this.bloco.length) {
            this.ativo = false;
            dialogBox.classList.add("hidden");
 
            if (this.fase === "finalBom" || this.fase === "finalRuim") {
                document.getElementById("imagemFinalJogo").src = imagemFinal;
                document.getElementById("telaFinalJogo").classList.remove("hidden");
                return;
            }
 
            if (this.fase === "intro") {
                faseAtual = 1;
                podeFalar = false;
                return;
            }
 
            if (this.fase === "finalQuiz") {
                faseAtual = faseAnteriorDoQuiz;
                podeFalar = false;
                return;
            }
 
            if (typeof quiz !== "undefined") {
                quiz.iniciar();
            }
            return;
        }
 
        this.mostrar();
    }
}
 
// FASES
class FaseManager {
    constructor(config) {
        this.backgrounds = config.backgrounds;
        this.plataformas = config.plataformas;
        this.itens = config.itens;
        this.sons = config.sons;
    }
    mudarFase(novaFase, resetarPosicao = true) {
        const faseAnterior = faseAtual;
        faseAtual = novaFase;
 
        bg.src = this.backgrounds[novaFase];
 
        if (this.sons[novaFase]) tocarSomDaFase(novaFase);
 
        teleporte10.classList.toggle("hidden", novaFase !== 10);
 
        npc1.classList.add("hidden");
        npc2.classList.add("hidden");
        if (novaFase === 3) npc1.classList.remove("hidden");
        if (novaFase === 5) npc2.classList.remove("hidden");
 
        if (resetarPosicao) {
            playerX = novaFase > faseAnterior ? 20 : 1520; // entrada pela esquerda ou direita
            player.style.left = playerX + "px";
        }
 
        this.mostrarItens(novaFase);
        this.mostrarPlataformas(novaFase);
    }
    mostrarPlataformas(fase) {
        document.querySelectorAll(".plataforma")
            .forEach(p => p.classList.add("hidden"));
 
        const lista = this.plataformas[fase];
        if (!lista) return;
 
        lista.forEach(plat => {
            const p = document.getElementById(plat.id);
            p.classList.remove("hidden");
            p.style.left = plat.left + "px";
            p.style.bottom = plat.bottom + "px";
            if (plat.cor) p.style.background = plat.cor;
        });
    }
    mostrarItens(fase) {
        document.querySelectorAll(".item")
            .forEach(i => i.classList.add("hidden"));
 
        const lista = this.itens[fase] || [];
 
        lista.forEach(dados => {
            const el = document.getElementById(dados.id);
            if (el.classList.contains("pego")) return; // item já coletado
 
            el.style.left = dados.left + "px";
            el.style.bottom = dados.bottom + "px";
            el.style.backgroundImage = `url('${dados.img}')`;
            el.dataset.valor = dados.valor;
            el.classList.remove("hidden");
        });
    }
}
// Camada de compatibilidade para não refatorar chamadas antigas
function mudarFase(novaFase, resetarPosicao = true) {
    faseManager.mudarFase(novaFase, resetarPosicao);
}
// Lógica de troca automática de fases
function verificarTrocaDeFase() {
 
    if (faseAtual === 10) {
        if (playerX < 0) {
            playerX = 0;
            player.style.left = playerX + "px";
        }
        return;
    }
    if (playerX < 0 && faseAtual > 1) {
        mudarFase(faseAtual - 1);
        return;
    }
    if (playerX > 1550 && faseAtual < 7) {
        mudarFase(faseAtual + 1);
        return;
    }
    if (faseAtual === 7 && playerX >= 1300 && !finalAtivado) {
        ativarFinalDoJogo();
    }
}
 
const dialogoManager = new Dialogo(audioManager);
 
// Backgrounds das fases
const backgrounds = {
    1: "imagens/background1.png",
    2: "imagens/background2.png",
    3: "imagens/background3.png",
    4: "imagens/background4.png",
    5: "imagens/background5.png",
    6: "imagens/background6.png",
    7: "imagens/background7.png",
    10: "imagens/background10.png"
};
 
const plataformasPorFase = {
    2: [
        { id: "plataforma1", left: 400, bottom: 250, cor: "rgba(112, 88, 65, 0.29)" },
        { id: "plataforma2", left: 200, bottom: 430, cor: "rgba(112, 88, 65, 0.29)" },
        { id: "plataforma3", left: 450, bottom: 570, cor: "rgba(112, 88, 65, 0.29)" },
        { id: "plataforma4", left: 10,  bottom: 755, cor: "rgba(112, 88, 65, 0.29)" },
        { id: "plataforma5", left: 1000,  bottom: 500, cor: "rgba(112, 88, 65, 0.29)" }
    ],
    10: [
        { id: "plataforma1", left: 300, bottom: 250, cor: "rgba(154, 233, 122, 0.49)" },
        { id: "plataforma2", left: 600, bottom: 430, cor: "rgba(226, 233, 122, 0.47)" },
        { id: "plataforma3", left: 900, bottom: 600, cor: "rgba(155, 228, 241, 0.28)" }
    ],
    4: [{ id: "plataforma1", left: 1200, bottom: 250, cor: "rgba(155, 228, 241, 0.28)" },
        { id: "plataforma2", left: 1200, bottom: 420, cor: "rgba(155, 228, 241, 0.28)" },
        { id: "plataforma3", left: 1200, bottom: 600, cor: "rgba(155, 228, 241, 0.28)" },
        { id: "plataforma4", left: 200, bottom: 250, cor: "rgba(155, 228, 241, 0.28)" },
        { id: "plataforma5", left: 200, bottom: 420, cor: "rgba(155, 228, 241, 0.28)" },
        { id: "plataforma6", left: 200, bottom: 600, cor: "rgba(155, 228, 241, 0.28)" }
    ],
    6: [ { id: "plataforma1", left: 250, bottom: 250, cor: "rgba(164, 255, 151, 0.28)" },
        { id: "plataforma2", left:  450, bottom: 350, cor: "rgba(164, 255, 151, 0.28)" },
        { id: "plataforma3", left:  650, bottom: 450, cor: "rgba(164, 255, 151, 0.28))" },
        { id: "plataforma4", left:  850, bottom: 550, cor: "rgba(164, 255, 151, 0.28)" },
        { id: "plataforma5", left:  1050, bottom: 650, cor: "rgba(164, 255, 151, 0.28)" },
        { id: "plataforma6", left:  1250, bottom: 750, cor: "rgba(164, 255, 151, 0.28)" },  
    ],
    7: [ { id: "plataforma1", left: 900, bottom: 450, cor: "rgba(163, 255, 151, 0.02)" },
        { id: "plataforma2", left:  790, bottom: 450, cor: "rgba(163, 255, 151, 0.02)" },
        { id: "plataforma3", left:  570, bottom: 217, cor: "rgba(163, 255, 151, 0.02)" },
        { id: "plataforma4", left:  740, bottom: 217, cor: "rgba(163, 255, 151, 0.02)" },
        { id: "plataforma5", left:  470, bottom: 327, cor: "rgba(163, 255, 151, 0.02)" },
        { id: "plataforma6", left:  270, bottom: 327, cor: "rgba(163, 255, 151, 0.02)" },
       
    ],
   
};
 const itensPorFase = {
    1: [
        { id: "item_f1_1", left: 200, bottom: 100, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f1_2", left: 1200, bottom: 150, img: "imagens/lixo.gif", valor: 15 }
       
    ],
    2: [
        { id: "item_f2_1", left: 400, bottom: 250, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_2", left: 200, bottom: 430, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_3", left: 450, bottom: 570, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_4", left: 1000, bottom: 500, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_5", left: 1000, bottom: 800, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_6", left: 1000, bottom: 90, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_7", left: 1600, bottom: 600, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_8", left: 1400, bottom: 90, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_9", left: 1590, bottom: 700, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_10", left: 800, bottom: 500, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f2_11", left: 850, bottom: 300, img: "imagens/lixo.gif", valor: 15 }
    ],
    10: [
        { id: "item_f10_1", left: 330, bottom: 250, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_2", left: 630, bottom: 430, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_3", left: 900, bottom: 600, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_4", left: 1000, bottom: 500, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_5", left: 1000, bottom: 100, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_6", left: 900, bottom: 300, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_7", left: 200, bottom: 650, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_8", left: 400, bottom: 800, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_9", left: 1500, bottom: 90, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f10_10", left: 1500, bottom: 400, img: "imagens/lixo.gif", valor: 15 }
    ],
    3: [
        { id: "item_f3_1", left: 400, bottom: 90, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f3_2", left: 600, bottom: 350, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f3_3", left: 800, bottom: 90, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f3_4", left: 1000, bottom: 350, img: "imagens/lixo.gif", valor: 15 }
    ],
    4: [
        { id: "item_f4_1", left: 400, bottom: 420, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_2", left: 400, bottom: 600, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_3", left: 400, bottom: 800, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_4", left: 600, bottom: 420, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_5", left: 600, bottom: 600, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_6", left: 600, bottom: 800, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_7", left: 800, bottom: 420, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_8", left: 800, bottom: 600, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_9", left: 800, bottom: 800, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_10", left: 1000, bottom: 420, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_11", left: 1000, bottom: 600, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f4_12", left: 1000, bottom: 800, img: "imagens/lixo.gif", valor: 15 }  
    ],
    5: [
        { id: "item_f5_1", left: 400, bottom: 90, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f5_2", left: 600, bottom: 350, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f5_3", left: 800, bottom: 90, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f5_4", left: 1000, bottom: 350, img: "imagens/lixo.gif", valor: 15 }
    ],
   
    6: [
        { id: "item_f6_1", left: 550, bottom: 250, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f6_2", left: 750, bottom: 350, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f6_3", left: 950, bottom: 450, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f6_4", left: 1150, bottom: 550, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f6_5", left: 1350, bottom: 650, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f6_6", left: 1550, bottom: 750, img: "imagens/lixo.gif", valor: 15 }
       
    ],
    7: [
        { id: "item_f7_1", left: 900, bottom: 470, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f7_2", left: 570, bottom: 225, img: "imagens/lixo.gif", valor: 15 },
        { id: "item_f7_3", left: 470, bottom: 345, img: "imagens/lixo.gif", valor: 15 }
    ]
   
};
 
// Itens coletáveis
const somColeta = new Audio("sounds/sfx/Coin.mp3");
somColeta.volume = 0.5;
 
function pegarItem(item) {
    const valor = Number(item.dataset.valor) || 1;
 
    pontuacaoMapa += valor;
    pontuacao = pontuacaoMapa;
    atualizarPontuacao();
 
    audioManager.adicionar("coleta", somColeta);
    audioManager.play("coleta", true);
 
    item.classList.add("pego");
 
    setTimeout(() => {
        item.classList.add("hidden");
    }, 300);
}
 
const faseManager = new FaseManager({
    backgrounds,
    plataformas: plataformasPorFase,
    itens: itensPorFase,
    sons: sonsPorFase
});
 
function verificarColeta() {
    const itens = document.querySelectorAll(".item:not(.pego)");
 
    itens.forEach(item => {
        const R1 = player.getBoundingClientRect();
        const R2 = item.getBoundingClientRect();
 
        if (
            R1.right > R2.left &&
            R1.left < R2.right &&
            R1.bottom > R2.top &&
            R1.top < R2.bottom
        ) {
            pegarItem(item);
        }
    });
}
 
// Controle de diálogos únicos por fase
const dialogoFeito = {
    3: false,
    5: false
};
 
function atualizarPontuacao() {
    scoreBox.textContent = "Pontos: " + pontuacao;
}
 
// Teleporte da fase 10
teleporte10.style.left = "1130px";
teleporte10.style.bottom = "730px";
 
const dialogos = {
    3: [
        { nome: "Onça", texto: "Ei Curupira! Quem está te seguindo?", imagem: "imagens/Onça1.png" },
        { nome: "Curupira", texto: "Não se preocupe, é amigo", imagem: "imagens/Curupira2.png" },
        { nome: "Onça", texto: "Amigo? Você tem mania de chamar qualquer um assim! Aposto que acabou de conhecê-lo!", imagem: "imagens/Onça1.png" },
        { nome: "Curupira", texto: " ...", imagem: "imagens/Curupira8.png"},
        { nome: "Curupira", texto: "Talvez...", imagem: "imagens/Curupira7.png"},
        { nome: "Onça", texto: "CHEGA! Eu mesma vou testa-lo!", imagem: "imagens/Onça2.png"},
        { nome: "Onça", texto: "Ei estranho! Vou te fazer perguntas! Você tem 25 segundos para responder cada uma!", imagem: "imagens/Onça2.png"},
        { nome: "Onça", texto: "...E eu não vou te ajudar com o tempo!", imagem: "imagens/Onça1.png"},
        { nome: "Curupira", texto: "Se prepare...", imagem: "imagens/Curupira3.png"},
        { nome: "Curupira", texto: " ! ", imagem: "imagens/Onça1.png"},
 
    ],
    5: [
        { nome: "Sucuri", texto: "Ssss Para onde acham que vão?", imagem: "imagens/Sucuri1.png" },
        { nome: "Curupira", texto: "Olá minha querida amiga! Como tem passado?", imagem: "imagens/Curupira1.png" },
        { nome: "Sucuri", texto: "Curupira! Tem um estranho te seguindo, precisa de ajuda? Sssss", imagem: "imagens/Sucuri2.png" },
        { nome: "Curupira", texto: "Não se preocupe, é nosso amigo, vai nos ajudar na missão", imagem: "imagens/Curupira7.png" },
        { nome: "Sucuri", texto: "E ele tem capacidade? Sabe algo sobre? Ssss", imagem: "imagens/Sucuri1.png" },
        { nome: "Curupira", texto: "Hmm... ", imagem: "imagens/Curupira8.png" },
        { nome: "Sucuri", texto: "SSSSSS já entendi, sempre assim, eu tenho que fazer tudo...", imagem: "imagens/Sucuri1.png" },
        { nome: "Sucuri", texto: "Ei estranho! Prepare-se! Ssss sss ss", imagem: "imagens/Sucuri1.png" },
       
    ],
    "intro": [
        { nome: "Curupira", texto: "Ei, quem é você? Está perdido?", imagem: "imagens/Curupira1.png" },
        { nome: "Curupira", texto: "Ah entendi! Você é amigo e veio ajudar na missão do meio ambiente, certo?", imagem: "imagens/Curupira7.png" },
        { nome: "Curupira", texto: "Me falaram mesmo sobre alguém que queria ver o futuro...Bom, no final, eu posso te mostrar", imagem: "imagens/Curupira1.png" },
        { nome: "Curupira", texto: "Tudo bem, não precisa falar nada, é só me ajudar a limpar essa parte da floresta, está cheio de lixo espalhado por aí", imagem: "imagens/Curupira7.png" },
        { nome: "Curupira", texto: "Vamos lá! Não é difícil, eu confio em você!", imagem: "imagens/Curupira2.png" }
       
    ],
    "finalBom": [
    { nome: "Curupira", texto: "Você conseguiu! Eu sabia que podia confiar em você!", imagem: "imagens/Curupira6.png" },
    { nome: "Curupira", texto: "Obrigado! Todo o meio ambiente agradece!", imagem: "imagens/Curupira6.png" },
    { nome: "Curupira", texto: "Venha! Vou te mostrar seu futuro!", imagem: "imagens/Curupira7.png" }
    ],
    "finalRuim": [
    { nome: "Curupira", texto: "Você não era meu amigo, afinal...", imagem: "imagens/Curupira9.png" },
    { nome: "Curupira", texto: "Você não se importa o suficiente, não é?", imagem: "imagens/Curupira9.png" },
    { nome: "Curupira", texto: "Você insiste em ver seu futuro?", imagem: "imagens/Curupira9.png" },
    { nome: "Curupira", texto: "Muito bem, vou mostra-lo a você...", imagem: "imagens/Curupira9.png" }
]
   
 
};
 
function ativarFinalDoJogo() {
    audioManager.pauseTodos(true);
    finalAtivado = true;
 
    if (pontuacao >= 650) {
        faseAtual = "finalBom";
        imagemFinal = "imagens/finalBom3.png";
        audioManager.play("finalBom", true);
        document.getElementById("textoFinal").textContent =
            "Final Bom! Você está pronto para o novo mundo!";
    } else {
        faseAtual = "finalRuim";
        imagemFinal = "imagens/finalRuim.png";
        audioManager.play("finalRuim", true);
        document.getElementById("textoFinal").textContent =
            "Final Ruim... Você sente um vazio indescritível...";
    }
 
    dialogoManager.iniciar(dialogos[faseAtual], faseAtual);
}
 
document.getElementById("btnReiniciar").onclick = () => {
    location.reload();
};
 
function iniciarDialogoInicial() {
    podeFalar = false;
    dialogoManager.iniciar(dialogos.intro, "intro");
}
// Controle de diálogo (tecla Space)
document.addEventListener("keydown", e => {
    if (e.code !== "Space") return;
 
    if (modoQuiz) {
        e.preventDefault();
        return;
    }
 
    if (dialogoManager.ativo) {
        e.preventDefault();
        dialogoManager.avancar();
        return;
    }
 
    if (podeFalar) {
        e.preventDefault();
        dialogoManager.iniciar(dialogos[faseAtual], faseAtual);
    }
});
 
function verificarProximidadeNPC() {
    let npc = null;
 
    if (faseAtual === 3) npc = npc1;
    if (faseAtual === 5) npc = npc2;
 
    if (!npc || dialogoFeito[faseAtual]) return;
 
    const distancia = Math.abs(playerX - npc.offsetLeft);
 
    if (distancia < 120 && !dialogoManager.ativo) {
        dialogoManager.iniciar(dialogos[faseAtual], faseAtual);
        dialogoFeito[faseAtual] = true;
    }
}
// Estado e física do player
let playerBottom = 70;
let isJumping = false;
let isMoving = false;
let direction = 1;
let moveSpeed = 10;
let gravity = 1.2;
let verticalVelocity = 0;
let jumpForce = 20;
// Sprites
const spriteIdle = "imagens/Player0.gif";
const spriteRun = "imagens/PlayerRun.gif";
const spriteJump = "imagens/PlayerJump.gif";
 
let currentState = "idle";
 
function setState(state) {
    if (currentState === state) return;
    currentState = state;
 
    if (state === "jump") {
        player.src = spriteJump;
    } else if (state === "run") {
        player.src = spriteRun + "?v=" + Date.now();
    } else {
        player.src = spriteIdle;
    }
 
    player.style.transform = `scaleX(${direction})`;
}
 
// Estado inicial do player
setState("idle");
player.style.left = playerX + "px";
player.style.bottom = playerBottom + "px";
 
// Controle de input
const keys = {
    right: false,
    left: false,
    jump: false
};
 
document.addEventListener("keydown", e => {
    if (dialogoManager.ativo) return;
 
    if (e.key === "ArrowRight" || e.key === "d") {
        keys.right = true;
        keys.left = false;
        direction = 1;
    }
 
    if (e.key === "ArrowLeft" || e.key === "a") {
        keys.left = true;
        keys.right = false;
        direction = -1;
    }
 
    if ((e.key === "ArrowUp" || e.key === "w") && !isJumping) {
        keys.jump = true;
        isJumping = true;
        verticalVelocity = jumpForce;
        setState("jump");
        audioManager.play("pulo", true);
    }
});
 
document.addEventListener("keyup", e => {
    if (e.key === "ArrowRight" || e.key === "d") keys.right = false;
    if (e.key === "ArrowLeft" || e.key === "a") keys.left = false;
    if (e.key === "ArrowUp" || e.key === "w") keys.jump = false;
});
 
// Menu inicial
btnJogar.addEventListener("click", () => {
    menuInicial.style.display = "none";
    scoreBox.classList.remove("hidden");
 
    audioManager.pause("menu", true);
    audioManager.play("global", true);
 
    mudarFase(1, false);
    iniciarDialogoInicial();
});
 
// Loop principal de física e jogo
setInterval(() => {
 
    // Direção atual baseada nas teclas ativas
    if (keys.right && !keys.left) direction = 1;
    if (keys.left && !keys.right) direction = -1;
 
    player.style.transform = `scaleX(${direction})`;
 
    // Movimento lateral
    if (keys.right) {
        playerX += moveSpeed;
        if (!isJumping) setState("run");
    }
 
    if (keys.left) {
        playerX -= moveSpeed;
        if (!isJumping) setState("run");
    }
 
    if (!keys.right && !keys.left && !isJumping) {
        setState("idle");
    }
 
    verificarTrocaDeFase();
 
    // Colisão com plataformas
    const plataformasVisiveis = document.querySelectorAll(".plataforma:not(.hidden)");
    let tocouAlguma = false;
 
    plataformasVisiveis.forEach(p => {
        const rect = p.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();
 
        const emCima =
            playerRect.bottom >= rect.top &&
            playerRect.bottom <= rect.top + 30 &&
            playerRect.right > rect.left &&
            playerRect.left < rect.right &&
            verticalVelocity <= 0;
        if (emCima) {
            tocouAlguma = true;
            playerBottom = parseInt(p.style.bottom) + 20;
            verticalVelocity = 0;
            isJumping = false;
            isOnGround = true;
 
            setState(keys.right || keys.left ? "run" : "idle");
        }
    });
 
    if (!tocouAlguma) {
        isJumping = true;
        isOnGround = false;
    }
    // Física do pulo
    if (isJumping) {
        verticalVelocity -= gravity;
        playerBottom += verticalVelocity;
 
        if (playerBottom <= 90) {
            playerBottom = 90;
            isJumping = false;
            verticalVelocity = 0;
            setState(keys.right || keys.left ? "run" : "idle");
        }
 
        player.style.bottom = playerBottom + "px";
    }
    // Sons de passo
    if (!isJumping) {
        if (keys.right || keys.left) {
            if (audioManager.audios["passo"].paused) {
                audioManager.play("passo");
            }
        } else {
            audioManager.pause("passo", true);
        }
    }
    // Acesso especial ao teto (fase 10)
    if (faseAtual === 2 && playerBottom > 800 && isJumping) {
        mudarFase(10);
        playerBottom = 400;
        verticalVelocity = -5;
        player.style.bottom = playerBottom + "px";
    }
 
    // Limites da tela
    playerX = Math.max(0, Math.min(playerX, 1550));
    player.style.left = playerX + "px";
 
    // Teleporte da fase 10
    if (faseAtual === 10) {
        const tpLeft = parseInt(teleporte10.style.left);
        const tpBottom = parseInt(teleporte10.style.bottom);
        const tpWidth = teleporte10.offsetWidth;
        const tpHeight = teleporte10.offsetHeight;
 
        const pLeft = playerX;
        const pRight = playerX + player.offsetWidth;
        const pBottom = playerBottom;
        const pTop = playerBottom + player.offsetHeight;
 
        if (
            pRight > tpLeft &&
            pLeft < tpLeft + tpWidth &&
            pTop > tpBottom &&
            pBottom < tpBottom + tpHeight
        ) {
            mudarFase(2);
            playerBottom = 300;
            playerX = 1000;
            verticalVelocity = 5;
            player.style.bottom = playerBottom + "px";
        }
    }
    // Atualizações gerais
    verificarTrocaDeFase();
    verificarProximidadeNPC();
    updateFootstepSound();
    verificarColeta();
 
}, 20);