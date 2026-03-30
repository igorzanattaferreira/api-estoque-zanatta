const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_FILE = './produtos.json';

const readData = () => {
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
};

const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

app.get('/produtos', (req, res) => {
    const produtos = readData();
    res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
    const produtos = readData();
    const produto = produtos.find(p => p.id === parseInt(req.params.id));
    if (!produto) return res.status(404).json({ mensagem: "Produto não encontrado" });
    res.json(produto);
});

app.post('/produtos', (req, res) => {
    const produtos = readData();
    const novoProduto = {
        id: produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1,
        nome: req.body.nome,
        preco: req.body.preco,
        quantidade: req.body.quantidade
    };
    produtos.push(novoProduto);
    writeData(produtos);
    res.status(201).json(novoProduto);
});

app.put('/produtos/:id', (req, res) => {
    const produtos = readData();
    const index = produtos.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ mensagem: "Produto não encontrado" });

    produtos[index] = { ...produtos[index], ...req.body };
    writeData(produtos);
    res.json(produtos[index]);
});

app.delete('/produtos/:id', (req, res) => {
    const produtos = readData();
    const novosProdutos = produtos.filter(p => p.id !== parseInt(req.params.id));
    
    if (produtos.length === novosProdutos.length) {
        return res.status(404).json({ mensagem: "Produto não encontrado" });
    }

    writeData(novosProdutos);
    res.status(204).send();
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});