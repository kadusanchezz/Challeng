let amigos = [];
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome ==="") {
        alert("Digite um nome antes de adicionar.");
        return;
    
    }
    if (amigos.includes(nome)) {
        alert("Esse nome ja foi adicionado.");
        return;
    }

    amigos.push(nome);
    input.value = "";
    atualizarLista();
}

function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((nome, index) => {
        const li = document.createElement("li");
        li.textContent = nome;

        const btn = document.createElement ("button");
        btn.textContent = "X";
        btn.style.marginLeft = "10px";
        btn.onclick = () => {
            amigos.splice(index, 1);
            atualizarLista();
        };

        li.appendChild(btn);
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Adicione pelomenos 2 amigos para sortear.");
        return;
    }

    let sorteio = [...amigos];
    for(let i = sorteio.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [sorteio[i], sorteio[j]] = [sorteio[j], sorteio[i]];

    }

    const receptores = sorteio.slice(1).concat(sorteio[0]);
    const listaResultado = document.getElementById("resultado");
    listaResultado.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = `${sorteio[i]} -> ${receptores[i]}`;
        listaResultado.appendChild(li);
    }
}