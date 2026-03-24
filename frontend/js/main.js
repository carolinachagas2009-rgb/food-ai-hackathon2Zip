/* Acessibilidade global */
function iniciarAcessibilidade() {

    const container = document.createElement("div");

    container.style.position = "fixed";
    container.style.bottom = "14vh";
    container.style.right = "20px";
    container.style.display = "flex";
    container.style.flexDirection = "column";
    container.style.gap = "5px";
    container.style.zIndex = "9999";

    container.innerHTML = `
    <button id="btn-ler" class="btn btn-dark btn-sm">🔊</button>
`;

    document.body.appendChild(container);

    let tamanho = 16;

    // LEITURA DA PÁGINA
    document.getElementById("btn-ler").addEventListener("click", () => {
        const texto = document.body.innerText;

        const fala = new SpeechSynthesisUtterance(texto);
        fala.lang = "pt-BR";

        speechSynthesis.cancel();
        speechSynthesis.speak(fala);
    });

}

// ativa automaticamente em qualquer página
document.addEventListener("DOMContentLoaded", () => {
    iniciarAcessibilidade();
});
console.log("main.js carregado");
const produtos = [//"Array"
    //SALGADOS
    { nome: "X Bacon", descricao: "Pão, carne e bacon", preco: "32,00", icone: "🍔", categoria: "salgados" },
    { nome: "X Tudo", descricao: "Completo", preco: "35,00", icone: "🍔", categoria: "salgados" },
    { nome: "X Egg", descricao: "pão, carne, ovo", preco: "28,00", icone: "🥚", categoria: "salgados" },
    { nome: "Misto Quente", descricao: "Pão, carne, presunto e queio", preco: "24,00", icone: "🧀", categoria: "salgados" },
    { nome: "Do Chefe", descricao: "Pão, 2 hamburguers, molho especial", preco: "37,00", icone: "🔪", categoria: "salgados" },
    { nome: "Picanha", descricao: "Pão, carne, picanha, barbecue", preco: "45,00", icone: "🍖", categoria: "salgados" },
    { nome: "Vegetariano", descricao: "Pão, carne vegetariana, salada", preco: "25,00", icone: "🥮", categoria: "salgados" },

    //BEBIDAS
    { nome: "Coca-Cola", descricao: "Lata 480ml", preco: "8,00", icone: "🥤", categoria: "bebidas" },
    { nome: "Guaraná", descricao: "Lata 480ml", preco: "6,00", icone: "🥤", categoria: "bebidas" },
    { nome: "Fanta Uva", descricao: "Lata 48ml", preco: "5,50", icone: "🥤", categoria: "bebidas" },
    { nome: "Fanta Laranja", descricao: "Lata 48ml", preco: "5,50", icone: "🥤", categoria: "bebidas" }, 
    { nome: "Suco Dell-Vale", descricao: "Garrafa 500ml", preco: "7,50", icone: "🧃", categoria: "bebidas" },
    { nome: "Guara-Viton", descricao: "Açai com guaraná", preco: "9,00", icone: "🧃", categoria: "bebidas" },

    //ACOMPANHAMENTOS
    { nome: "Batata Frita P", descricao: "Porção Peuqena", preco: "12,00", icone: "🍟", categoria: "acompanhamentos" },
    { nome: "Batata Frita M", descricao: "Porção média", preco: "15,00", icone: "🍟", categoria: "acompanhamentos" },
    { nome: "Batata Frita G", descricao: "Porção Grande", preco: "17,00", icone: "🍟", categoria: "acompanhamentos" },
    { nome: "Batata Frita I", descricao: "Individual", preco: "9,00", icone: "🍟", categoria: "acompanhamentos" },
    { nome: "Batata Frita B", descricao: "com bacon", preco: "20,00", icone: "🍟", categoria: "acompanhamentos" },

    //DOCES
    { nome: "Bolo no pote", descricao: "Chocolate", preco: "10,00", icone: "🍰", categoria: "doces" },
    { nome: "Bolo no pote", descricao: "Morango", preco: "12,00", icone: "🍰", categoria: "doces" },
    { nome: "Bolo no pote", descricao: "Nutella", preco: "13,00", icone: "🍰", categoria: "doces" },
    { nome: "sorvete", descricao: "Chocolate", preco: "7,00", icone: "🍦", categoria: "doces" },
    { nome: "Sorvete", descricao: "Morango", preco: "7,00", icone: "🍦", categoria: "doces" },
    { nome: "Sorvete", descricao: "Uva", preco: "7,00", icone: "🍦", categoria: "doces" }

];


const container = document.getElementById("lista-produtos");

//pega categoria da página
const categoriaPagina = document.body.dataset.categoria;

//filtra automaticamente
const filtrados = produtos.filter(p => p.categoria === categoriaPagina);

//renderiza
filtrados.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("produto");

    card.innerHTML = `
    
        <div class="info">
            <h2>${produto.nome}</h2>
            <p>${produto.descricao}</p>
            <div style="display:flex; gap:5px; margin-top:5px;">
                <button onclick='adicionarCarrinho(${JSON.stringify(produto)})'>
                    + Item
                </button>

                <button onclick='adicionarCombo(${JSON.stringify(produto)})'>
                    Combo
                </button>
            </div>
        </div>

        <div class="icone">${produto.icone}</div>
        <div class="preco">R$ ${produto.preco}</div>
    `;

    container.appendChild(card);
});


/* Area do carrinho */
function adicionarCarrinho(produto){
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // verifica se já existe
    let existente = carrinho.find(p => p.nome === produto.nome);

    if(existente){
        existente.qtd += 1;
    } else {
        produto.qtd = 1;
        carrinho.push(produto);
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Produto adicionado!");
}
/*Função completa do carrinho (com quantidade) */
function carregarCarrinho(){
    const container = document.getElementById("carrinho-lista");
    const totalSpan = document.getElementById("total");

    if(!container) return;

    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    container.innerHTML = "";
    let total = 0;

    carrinho.forEach((produto, index) => {

        // converter preço
        let precoNumero = parseFloat(produto.preco.replace(",", "."));
        let subtotal = precoNumero * produto.qtd;

        total += subtotal;

        const item = document.createElement("div");
        item.classList.add("produto");

        item.innerHTML = `
            <div class="info">
                <h2>${produto.nome}</h2>
                <p>${produto.descricao}</p>

                <div>
                    <button onclick="diminuir(${index})">-</button>
                    <span>${produto.qtd}</span>
                    <button onclick="aumentar(${index})">+</button>
                </div>
            </div>

            <div class="icone">${produto.icone}</div>
            <div class="preco">R$ ${produto.preco}</div>
        `;

        container.appendChild(item);
    });

    totalSpan.textContent = total.toFixed(2);
}
/*Botões + e - */
function aumentar(index){
    let carrinho = JSON.parse(localStorage.getItem("carrinho"));

    carrinho[index].qtd += 1;

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    carregarCarrinho();
}

function diminuir(index){
    let carrinho = JSON.parse(localStorage.getItem("carrinho"));

    carrinho[index].qtd -= 1;

    if(carrinho[index].qtd <= 0){
        carrinho.splice(index, 1);
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    carregarCarrinho();
}
/*Finalizar compra */
function finalizarCompra(){
    localStorage.removeItem("carrinho");
    alert("Compra finalizada!");
    window.location.href = "index.html";
}
carregarCarrinho();

/*Função da AI */
async function buscarIA(){
    const texto = document.getElementById("entradaIA").value.toLowerCase();
    const container = document.getElementById("resultadoIA");

    if(!texto){
        container.innerHTML = "Digite algo.";
        return;
    }

    container.innerHTML = "Pensando...";

    try {
        const resposta = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=SUA_CHAVE`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `Você é um atendente de lanchonete.
                        Com base nisso: "${texto}", diga apenas palavras-chave de comida.
                        Exemplo de resposta: bacon, queijo, doce`
                    }]
                }]
            })
        });

        const data = await resposta.json();

        if (!data.candidates) {
            container.innerHTML = "Erro na IA.";
            return;
        }

        const respostaIA = data.candidates[0].content.parts[0].text.toLowerCase();

        /*FILTRO INTELIGENTE NO SEU ARRAY */
        const sugestoes = produtos.filter(p =>
            respostaIA.includes(p.nome.toLowerCase()) ||
            respostaIA.includes(p.descricao.toLowerCase())
        );

        container.innerHTML = "";

        if(sugestoes.length === 0){
            container.innerHTML = "<p>Nenhuma sugestão encontrada</p>";
            return;
        }

        sugestoes.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("produto");

    /*Sugestões inteligentes */
    let sugestaoExtra = "";

    if(produto.categoria === "salgados"){
        const bebida = produtos.find(p => p.categoria === "bebidas");
        const acompanhamento = produtos.find(p => p.categoria === "acompanhamentos");

        sugestaoExtra = `
            <p style="font-size:12px;color:gray">
                Combina com: ${bebida.nome} + ${acompanhamento.nome}
            </p>
        `;
    }

    if(produto.categoria === "doces"){
        const bebida = produtos.find(p => p.categoria === "bebidas");

        sugestaoExtra = `
            <p style="font-size:12px;color:gray">
                Combina com: ${bebida.nome}
            </p>
        `;
    }

    /*Card com sugestão */
    card.innerHTML = `
        <div class="info">
            <h2>${produto.nome}</h2>
            <p>${produto.descricao}</p>

            ${sugestaoExtra}

            <button onclick='adicionarCarrinho(${JSON.stringify(produto)})'>
                Adicionar
            </button>
        </div>

        <div class="icone">${produto.icone}</div>
        <div class="preco">R$ ${produto.preco}</div>
    `;

    container.appendChild(card);
});

    } catch (erro) {
        container.innerHTML = "Erro ao conectar.";
        console.error(erro);
    }
}

/*Ai mais Adicionar ao Carrinho */
function adicionarCombo(produto){
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    /*Produto principal */
    carrinho.push({ ...produto, qtd: 1 });

    /*Bebida */
    const bebida = produtos.find(p => p.categoria === "bebidas");
    carrinho.push({ ...bebida, qtd: 1 });

    /*Acompanhamento */
    const acompanhamento = produtos.find(p => p.categoria === "acompanhamentos");
    carrinho.push({ ...acompanhamento, qtd: 1 });

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    alert("Combo adicionado!");
}