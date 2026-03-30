# 🚀 API REST - Node.js + Express + PostgreSQL

API RESTful desenvolvida com **Node.js**, **Express** e **PostgreSQL** utilizando **Sequelize ORM**, com CRUD completo, paginação, migrations e seeds.

---

## 📋 Diagrama de Banco de Dados

| Tabela               | Descrição                              |
|----------------------|----------------------------------------|
| `situations`         | Situações dos usuários                 |
| `users`              | Usuários do sistema                    |
| `product_categories` | Categorias de produtos                 |
| `product_situations` | Situações dos produtos                 |
| `products`           | Produtos                               |

### Relacionamentos
- `users` → `situations` (N:1)
- `products` → `product_categories` (N:1)
- `products` → `product_situations` (N:1)

---

## 📁 Estrutura do Projeto

```
src/
├── config/
│   ├── database.js        # Config do Sequelize CLI
│   └── sequelize.js       # Instância do Sequelize
├── controllers/           # Lógica de requisição/resposta
├── entities/              # Classes de entidade (tipagem)
├── middlewares/           # Logger e tratamento de erros
├── migrations/            # Migrations do banco de dados
├── models/                # Models Sequelize
├── routes/                # Definição de rotas
├── seeders/               # Dados iniciais (seeds)
├── services/              # Regras de negócio + paginação
├── app.js                 # Configuração do Express
└── server.js              # Ponto de entrada
```

---

## ⚙️ Configuração

### Pré-requisitos
- Node.js >= 18.x
- PostgreSQL >= 14.x

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
```bash
cp .env.example .env
```

Edite o arquivo `.env`:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=api_db
DB_USER=postgres
DB_PASS=postgres
NODE_ENV=development
```

### 3. Criar o banco de dados
```sql
CREATE DATABASE api_db;
```

### 4. Executar as migrations
```bash
npm run migrate
```

### 5. Executar os seeds
```bash
npm run seed
```

### 6. Iniciar o servidor
```bash
# Desenvolvimento (com hot-reload)
npm run dev

# Produção
npm start
```

---

## 📡 Endpoints da API

Base URL: `http://localhost:3000/api`

### 🔵 Situations — `/api/situations`
| Método | Rota              | Descrição             |
|--------|-------------------|-----------------------|
| GET    | `/situations`     | Listar (paginado)     |
| GET    | `/situations/:id` | Buscar por ID         |
| POST   | `/situations`     | Criar                 |
| PUT    | `/situations/:id` | Atualizar             |
| DELETE | `/situations/:id` | Remover               |

### 🟢 Users — `/api/users`
| Método | Rota          | Descrição             |
|--------|---------------|-----------------------|
| GET    | `/users`      | Listar (paginado)     |
| GET    | `/users/:id`  | Buscar por ID         |
| POST   | `/users`      | Criar                 |
| PUT    | `/users/:id`  | Atualizar             |
| DELETE | `/users/:id`  | Remover               |

### 🟡 Product Categories — `/api/product-categories`
| Método | Rota                      | Descrição             |
|--------|---------------------------|-----------------------|
| GET    | `/product-categories`     | Listar (paginado)     |
| GET    | `/product-categories/:id` | Buscar por ID         |
| POST   | `/product-categories`     | Criar                 |
| PUT    | `/product-categories/:id` | Atualizar             |
| DELETE | `/product-categories/:id` | Remover               |

### 🟠 Product Situations — `/api/product-situations`
| Método | Rota                       | Descrição             |
|--------|----------------------------|-----------------------|
| GET    | `/product-situations`      | Listar (paginado)     |
| GET    | `/product-situations/:id`  | Buscar por ID         |
| POST   | `/product-situations`      | Criar                 |
| PUT    | `/product-situations/:id`  | Atualizar             |
| DELETE | `/product-situations/:id`  | Remover               |

### 🔴 Products — `/api/products`
| Método | Rota             | Descrição             |
|--------|------------------|-----------------------|
| GET    | `/products`      | Listar (paginado)     |
| GET    | `/products/:id`  | Buscar por ID         |
| POST   | `/products`      | Criar                 |
| PUT    | `/products/:id`  | Atualizar             |
| DELETE | `/products/:id`  | Remover               |

---

## 📄 Paginação

Todos os endpoints de listagem aceitam os parâmetros:

| Parâmetro | Tipo    | Padrão | Descrição              |
|-----------|---------|--------|------------------------|
| `page`    | integer | 1      | Número da página       |
| `limit`   | integer | 10     | Itens por página (max 100) |

**Exemplo:**
```
GET /api/products?page=2&limit=5
```

**Resposta:**
```json
{
  "data": [...],
  "meta": {
    "total": 50,
    "page": 2,
    "limit": 5,
    "totalPages": 10,
    "hasNextPage": true,
    "hasPrevPage": true
  }
}
```

---

## 📦 Exemplos de Payload

### Criar Usuário
```json
POST /api/users
{
  "name": "João Silva",
  "email": "joao@email.com",
  "situationId": 1
}
```

### Criar Produto
```json
POST /api/products
{
  "name": "Notebook Gamer",
  "productCategoryId": 1,
  "productSituationId": 1
}
```

---

## 🛠️ Scripts disponíveis

```bash
npm run dev           # Inicia com nodemon
npm start             # Inicia em produção
npm run migrate       # Executa migrations
npm run migrate:undo  # Desfaz todas as migrations
npm run seed          # Executa todos os seeds
npm run seed:undo     # Desfaz todos os seeds
```

---

## 🧰 Tecnologias

- **Node.js** — Runtime JavaScript
- **Express** — Framework web
- **PostgreSQL** — Banco de dados relacional
- **Sequelize** — ORM para Node.js
- **dotenv** — Gerenciamento de variáveis de ambiente
- **nodemon** — Hot-reload em desenvolvimento
