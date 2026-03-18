const api = "http://localhost:3000/livros";
const container = document.getElementById("container");

async function buscarTodos() {
    const response = await fetch(api);
    const data = await response.json();

    container.innerHTML = "";

    data.map(livro => {

        const div = document.createElement("div");
        const titulo = document.createElement("h2");
        const link = document.createElement("a");
        const img = document.createElement("img");
        const valor = document.createElement("p");
        valor.innerText = "Valor: R$ " + Number(livro.valor).toFixed(2);
        

        titulo.innerText = livro.titulo;

        img.src = livro.imagem;
        img.alt = livro.titulo;
        img.style.width = "100%";

        link.innerText = "Mais informações";
        link.setAttribute("href", `livro.html?id=${livro.id}`);

        div.appendChild(img);
        div.appendChild(titulo);
        div.appendChild(link);
        div.appendChild(valor);

        container.appendChild(div);
    });
}

buscarTodos();