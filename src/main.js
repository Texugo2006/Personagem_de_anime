const personagens = [
    {
        id: "sasori",
        nome: "Sasori",
        imagem: "/imagens/sasori.png", 
        descricao: "Membro da Akatsuki e mestre das marionetes. Esta imagem captura um momento trágico e decisivo, onde ele é confrontado e 'abraçado' por suas próprias criações, as marionetes Pai e Mãe.",
        poderes: ["Mestre de Marionetes", "Veneno Mortal", "Corpo de Boneco", "Areia de Ferro"],
        porQueGosto: "O que mais me fascina no Sasori é a sua tragédia pessoal disfarçada de frieza. Ele transformou o próprio coração numa casca vazia porque a dor da solidão era insuportável demais para sentir. A ironia trágica dele morrer abraçado pelas marionetes que criou para simular seus pais mostra que todo o seu niilismo era só o reflexo de uma criança solitária. Essa profundidade psicológica me prende muito ao personagem."
    },
    {
        id: "itachi",
        nome: "Itachi Uchiha",
        imagem: "/imagens/itachi.png", 
        descricao: "O prodigioso shinobi que viveu nas sombras como um renegado para proteger sua vila e, acima de tudo, seu irmão. A imagem mostra seu último sorriso, coberto de sangue e lágrimas, um momento de alívio puro e amor.",
        poderes: ["Mestre de Genjutsu", "Mangekyō Sharingan", "Amaterasu", "Susano'o"],
        porQueGosto: "Gosto do Itachi porque ele representa o peso do amor levado às últimas consequências. Ele aceitou ser o vilão da história, viver nas sombras e carregar o ódio do próprio irmão de forma silenciosa. Aquele sorriso final, banhado em sangue, não é apenas triste, mas a prova de que ele suportou o insuportável. É um sacrifício tão profundo e doloroso que torna impossível não admirar a sua lealdade."
    }
];

function renderizarGaleria() {
    const galeria = document.getElementById('galeria');
    if (!galeria) return; 
    
    galeria.innerHTML = personagens.map(p => `
        <section class="personagem-card-resumo">
            <h1 class="header-title-resumo">${p.nome}</h1>
            <div class="image-wrapper">
                <img src="${p.imagem}" alt="${p.nome}">
            </div>
            <a href="/detalhes.html?id=${p.id}" class="btn-ver-mais">Ver História Completa</a>
        </section>
    `).join('');
}

function renderizarDetalhes() {
    const detalhesDiv = document.getElementById('detalhes-personagem');
    if (!detalhesDiv) return; 

    const parametrosUrl = new URLSearchParams(window.location.search);
    const idPersonagem = parametrosUrl.get('id');
    const p = personagens.find(char => char.id === idPersonagem);

    if (p) {
        detalhesDiv.innerHTML = `
            <section class="personagem-section">
                <h1 class="header-title">${p.nome}</h1>
                <div class="image-wrapper">
                    <img src="${p.imagem}" alt="${p.nome}">
                </div>
                <h2>Descrição</h2>
                <p>${p.descricao}</p>
                <h2>Poderes e Habilidades</h2>
                <div class="tags">
                    ${p.poderes.map(poder => `<span class="tag">${poder}</span>`).join('')}
                </div>
                <h2>Por que eu gosto</h2>
                <p>${p.porQueGosto}</p>
            </section>
        `;
    } else {
        detalhesDiv.innerHTML = `<h1 class="header-title">Personagem não encontrado.</h1>`;
    }
}

renderizarGaleria();
renderizarDetalhes();