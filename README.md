
# API de Produtos

## Relatório

Este projeto implementa uma API REST simples para gerenciamento de produtos utilizando Node.js e Express. Os dados são armazenados na memória, permitindo operações de criação, leitura, atualização total/parcial e remoção de produtos. Pasta prints_postman com as imagens do funcionamento.

## Rotas Implementadas

- **POST /produtos**  
	Cria um novo produto.  
	- Body: `{ "nome": "string", "preco": number }`  
	- Status: `201 Created` (sucesso), `400 Bad Request` (dados ausentes)

- **GET /produtos**  
	Lista todos os produtos.  
	- Status: `200 OK`

- **GET /produtos/:id**  
	Retorna um produto pelo ID.  
	- Status: `200 OK` (sucesso), `404 Not Found` (não encontrado)

- **PUT /produtos/:id**  
	Atualiza totalmente um produto.  
	- Body: `{ "nome": "string", "preco": number }`  
	- Status: `200 OK` (sucesso), `400 Bad Request` (dados ausentes), `404 Not Found` (não encontrado)

- **PATCH /produtos/:id**  
	Atualiza parcialmente um produto.  
	- Body: `{ "nome": "string", "preco": number }` (qualquer campo)  
	- Status: `200 OK` (sucesso), `404 Not Found` (não encontrado)

- **DELETE /produtos/:id**  
	Remove um produto pelo ID.  
	- Status: `204 No Content` (sucesso), `404 Not Found` (não encontrado)

## Status Codes Utilizados

- `200 OK` – Requisição bem-sucedida
- `201 Created` – Recurso criado com sucesso
- `204 No Content` – Recurso removido com sucesso
- `400 Bad Request` – Dados inválidos ou ausentes
- `404 Not Found` – Produto não encontrado

## Como rodar o projeto

1. Instale as dependências:
	 ```powershell
	 cd aula_02_pi2_2025
	 npm install
	 ```

2. Inicie o servidor:
	 ```powershell
	 node atividade.js
	 ```

3. O servidor estará disponível em:  
	 `http://localhost:3000`
