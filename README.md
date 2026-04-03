# Backend API Base (Node + Postgres)

Base de API com Node.js, Express, TypeScript, PostgreSQL, migrações com `node-pg-migrate`, logging com `pino` e testes com `vitest`.

## Pré-requisitos

- Node.js 20+
- npm 10+
- Docker + Docker Compose

## Configuração de ambiente

1. Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

2. Ajuste os valores no `.env` (principalmente `DATABASE_URL` e credenciais do Postgres).

## Subir infraestrutura (Postgres + pgAdmin)

```bash
docker compose up -d
```

Parar e remover containers:

```bash
docker compose down
```

Parar e remover também o volume do banco:

```bash
docker compose down -v
```

Listar containers em execução:

```bash
docker ps
```

Listar todos os containers (incluindo parados):

```bash
docker ps -a
```

Remover containers do projeto:

```bash
docker compose rm -f
```

Remover um container específico:

```bash
docker rm -f nome_ou_id_do_container
```

### Recriar containers com imagens atualizadas

**Serviços só com imagem do registry** (como neste projeto: Postgres e pgAdmin): para baixar de novo as camadas da imagem e subir de novo:

```bash
docker compose down
docker compose pull
docker compose up -d
```

**Quando existir um serviço com `build:` (Dockerfile)**: para descartar cache de build e subir sempre com o que está no Dockerfile:

```bash
docker compose down
docker compose build --no-cache
docker compose up -d
```

Em um único passo (rebuild + subir):

```bash
docker compose up -d --build --force-recreate
```

Use `--no-cache` no `build` quando mudanças no Dockerfile não aparecerem no container (layers antigas em cache).

### Troubleshooting de conexão com Postgres

Erro comum:

```text
connection refused 127.0.0.1:5432
```

Checklist:

1. Verifique se os serviços estão de pé:

```bash
docker compose ps
```

2. Se estiver conectando pelo **pgAdmin (rodando em container)**, use:
   - Host: `postgres`
   - Port: `5432`
   - Database: `local_db` (ou valor do seu `.env`)
   - Username: `local_user` (ou valor do seu `.env`)
   - Password: `local_password` (ou valor do seu `.env`)

3. Se estiver conectando por um cliente no **host local** (fora do Docker), use:
   - Host: `127.0.0.1` ou `localhost`
   - Port: `5432`

4. Se você mudou `POSTGRES_USER`, `POSTGRES_PASSWORD` ou `POSTGRES_DB` depois de já ter subido o banco, recrie o volume:

```bash
docker compose down -v
docker compose up -d
```

## Rodar a API localmente

Instalar dependências:

```bash
npm install
```

Executar em modo desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

Executar build:

```bash
npm run start
```

## Migrações

Criar nova migração:

```bash
npm run migration:create -- nome-da-migracao
```

Aplicar migrações:

```bash
npm run migration:up
```

Reverter última migração:

```bash
npm run migration:down
```

## Qualidade e testes

Lint:

```bash
npm run lint
```

Typecheck:

```bash
npm run typecheck
```

Testes:

```bash
npm test
```

Healthcheck disponível em:

```text
GET http://localhost:3000/health
```

pgAdmin disponível em:

```text
http://localhost:5050
```
