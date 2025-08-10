# Frontend - Rifa Beneficente

Esta é a interface do usuário da aplicação, construída com Next.js e Tailwind CSS.

## Requisitos

- Node.js (v18+)

## Instalação

1. Clone o repositório.
2. Navegue até a pasta `frontend`: `cd frontend`
3. Instale as dependências: `npm install`

## Rodando o Projeto

### Desenvolvimento

1. Crie um arquivo `.env.local` na raiz da pasta `frontend` e adicione a variável `NEXT_PUBLIC_API_URL`.
2. Rode o comando: `npm run dev`

O site estará acessível em `http://localhost:3000`.

### Produção

O projeto é containerizado com Docker. Use o `docker-compose.yml` na raiz do projeto para construir e rodar a imagem em produção.
