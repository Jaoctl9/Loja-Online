
let carrinho = [];

async function carregarProdutos() { 
    const response = await fetch("http://localhost:3000/produtos");

    const produtos = await response.json();

    const lista = document.getElementById("container-produtos");
    lista.innerHTML = '';

    produtos.forEach(produto => {
        const div = document.createElement("div");
        div.classList.add('produto');
        div.innerHTML = `
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco.toFixed(2)}</p>
        <button onclick="btn-adicionar(${produto.id})">Adicionar</button>
    
        `;
        lista.appendChild(div);
    });

}

// Adicionar produto ao carrinho 

async function adicionarCarrinho(id) { 
    await fetch('http://localhost:3000/carrinho', {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idProduto: id })
    });
    atualizarCarrinho();
}



const carrinhoElement = document.getElementById('carrinho');
const abrirCarrinhoBtn = document.getElementById('abrirCarrinho');
const fecharCarrinhoBtn = document.getElementById('fecharCarrinho');
const limparCarrinhoBtn = document.getElementById('limparCarrinho');
const overlay = document.getElementById('overlay')

abrirCarrinhoBtn.addEventListener('click', () => {
    carrinhoElement.classList.add('ativo');
    overlay.classList.add('ativo');
    abrirCarrinhoBtn.style.display = "none";
    atualizarCarrinho();
});

fecharCarrinhoBtn.addEventListener('click', () => {
    carrinhoElement.classList.remove('ativo');
    overlay.classList.remove('ativo');
    abrirCarrinhoBtn.style.display = "block";

});

overlay.addEventListener('click', () => {
    carrinhoElement.classList.remove('ativo');
    overlay.classList.remove('ativo');
    abrirCarrinhoBtn.style.display = 'block';
});



limparCarrinhoBtn.addEventListener('click', async () => {
    await fetch('http://localhost:3000/carrinho', {
        method: 'DELETE'
    });

    atualizarCarrinho();

});

// Atualizar carrinho

async function atualizarCarrinho() {
    const response = await fetch('http://localhost:3000/carrinho');
    const dados = await response.json();

    const listaCarrinho = document.getElementById('carrinho-lista');
    const totalElement = document.getElementById('total');

    listaCarrinho.innerHTML = '';
    let total = 0;

    dados.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML= `
        <span>${item.nome}</span>
        <span>R$ ${item.preco.toFixed(2)}</span>
        `;
        listaCarrinho.appendChild(li);
        total += item.preco;
    });

    totalElement.textContent = total.toFixed(2);
}



carregarProdutos();
atualizarCarrinho();