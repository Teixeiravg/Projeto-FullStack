const api = "http://localhost:3000/livros";

function enviar() {
    fetch(api, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            titulo: document.getElementById("titulo").value,
            autor: document.getElementById("autor").value,
            descricao: document.getElementById("descricao").value,
            imagem: document.getElementById("imagem").value,
            valor: document.getElementById("valor").value
            
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("Livro cadastrado!");
    });

    
}

function voltar() {
    window.location.href = "index.html";
}