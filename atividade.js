const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Simulando banco de dados em memória
let produtos = [];
let idCounter = 1;

// Criar novo produto (POST /produtos)
app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;
    if (!nome || preco === undefined) {
        return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
    }

    const novoProduto = { id: idCounter++, nome, preco };
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

// Listar todos os produtos (GET /produtos)
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

// Obter um produto por ID (GET /produtos/:id)
app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) {
        return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });
    }
    res.json(produto);
});

// Atualização total (PUT /produtos/:id)
app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco } = req.body;
    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });
    }

    if (!nome || preco === undefined) {
        return res.status(400).json({ erro: 'Nome e preço são obrigatórios para atualização total' });
    }

    produto.nome = nome;
    produto.preco = preco;
    res.json(produto);
});

// Atualização parcial (PATCH /produtos/:id)
app.patch('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco } = req.body;
    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });
    }

    if (nome !== undefined) {
        produto.nome = nome;
    }
    if (preco !== undefined) {
        produto.preco = preco;
    }

    res.json(produto);
});

// Deletar produto (DELETE /produtos/:id)
app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });
    }

    produtos.splice(index, 1);
    res.status(204).send();
});

// Subir o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
