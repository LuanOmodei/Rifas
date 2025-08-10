# Backend - Rifa Beneficente

Este é o servidor backend da aplicação, construído com NestJS.

## Requisitos

- Node.js (v18+)
- Docker

## Instalação

1. Clone o repositório.
2. Navegue até a pasta `backend`: `cd backend`
3. Instale as dependências: `npm install`

## Rodando o Projeto

### Desenvolvimento

1. Crie um arquivo `.env` na raiz da pasta `backend` (use o `.env.example` como base).
2. Certifique-se de que o banco de dados PostgreSQL está rodando (você pode usar o `docker-compose.yml` da raiz do projeto).
3. Rode o comando: `npm run start:dev`

O servidor estará rodando em `http://localhost:3001`.

### Produção

O projeto é containerizado com Docker. Use o `docker-compose.yml` na raiz do projeto para construir e rodar a imagem em produção.
