const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const DB_PATH = './db.json';

function lerBanco() {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
}

function salvaBanco(dados) {
    fs.writeFileSync(DB_PATH, JSON.stringify(dados, null, 2), 'utf-8');
}

//Listar produtos

app.get('/produtos', (req, res) => {
const db = lerBanco();
res.json(db.produtos);
});

// Listar carrinho

app.get('/carrinho', (req, res) => {
    const db = lerBanco();
    res.json(db.carrinho);
}); 

// Adicionar o item no carrinho 

app.post('/carrinho' , (req, res) => {
    console.log("Body recebido", req.body);
    const { idProduto } = req.body;
    const db = lerBanco();

    const produto = db.produtos.find(p => p.id === idProduto);
    if (!produto) {
        return res.status(404).json({ message: "Produto não encontrado" });

    }

    db.carrinho.push(produto);
    salvaBanco(db);

    res.json({ message: "Produto adicionado ao carrinho", produto });

});

// Limpando carrinho

app.delete("/carrinho", (req, res) => {
    const db = lerBanco();
    db.carrinho = [];
    salvaBanco(db);


    res.json({ message: "Carrinho limpo com sucesso!"});
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http:localhost:${PORT}`);
});
