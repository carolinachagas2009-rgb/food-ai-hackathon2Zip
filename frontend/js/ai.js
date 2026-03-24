const API_KEY = "SUA_CHAVE_AQUI";

async function buscarIA(){
    const texto = document.getElementById("entradaIA").value;
    const container = document.getElementById("resultadoIA");

    if(!texto){
        container.innerHTML = "Digite algo para buscar.";
        return;
    }

    container.innerHTML = "Pensando...";

    try {
        const resposta = await fetch(`https://generativelanguage.googleapis.com/
            v1beta/models/gemini-2.5-flash:generateContent?key=${"AIzaSyAM65IEtEWZlk_Fo4BrRykt3HXoM3xtWeQ"}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `Você é um atendente de lanchonete. Sugira comidas do cardápio de
                         forma curta e direta. Cliente pediu: ${texto}`
                    }]
                }]
            })
        });

        const data = await resposta.json();

        console.log("RESPOSTA:", data);

        if (!data.candidates) {
            container.innerHTML = "Erro na resposta da IA.";
            return;
        }

        const respostaIA = data.candidates[0].content.parts[0].text;

        container.innerHTML = `
            <div class="produto">
                <div class="info">
                    <h2>Sugestão</h2>
                    <p>${respostaIA}</p>
                </div>
            </div>
        `;

    } catch (erro) {
        container.innerHTML = "Erro ao conectar com a IA.";
        console.error(erro);
    }
}// AIzaSyAM65IEtEWZlk_Fo4BrRykt3HXoM3xtWeQ