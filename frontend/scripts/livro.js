const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

const api = `http://localhost:3000/livros/${id}`;
const div = document.getElementById("detalhes");

fetch(api)
    .then(res => res.json())
    .then(livro => {

        const titulo = document.createElement("h1");
        const autor = document.createElement("p");
        const descricao = document.createElement("p");
        const img = document.createElement("img");
        const botao = document.createElement("button");
        const valor = document.createElement("p");
        valor.innerText = "Valor: R$ " + Number(livro.valor).toFixed(2);
        const voltar = document.createElement("button");

        voltar.innerText = "Voltar";
        voltar.id = "btnVoltar";
        voltar.onclick = () => {
        window.location.href = "index.html";
        };

        titulo.innerText = livro.titulo;
        autor.innerText = "Autor: " + livro.autor;
        descricao.innerText = "Descrição: " + livro.descricao;

        img.src = livro.imagem;
        img.alt = livro.titulo;
        img.style.width = "250px";

        botao.innerText = "Excluir";
        botao.onclick = () => excluir();

        div.appendChild(img);   
        div.appendChild(titulo);
        div.appendChild(autor);
        div.appendChild(descricao);
        div.appendChild(valor); 
        div.appendChild(botao);
        div.appendChild(voltar);
    });

function excluir() {
    fetch(api, {
        method: "DELETE"
    })
    .then(() => {
        alert("Livro excluído!");
        window.location.href = "index.html";
    });
}