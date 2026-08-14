# Mini Kanban

Aplicação web de gerenciamento de tarefas desenvolvida como desafio técnico Fullstack. Inspirada no estilo visual do Trello, oferece um quadro Kanban interativo com três colunas (A Fazer, Em Andamento, Concluído) e suporte a prioridades nas tarefas.

## 🚀 Tecnologias

### Frontend
- React 19
- Vite 8
- ESLint (regras para React Hooks e Refresh)
- Fetch API (nativo)

### Backend
- Go 1.26
- Gin (Web Framework)
- ModernC SQLite (driver puro, sem CGO)

### Banco de Dados
- SQLite (persistência local)

## 📋 Funcionalidades

- **Criar tarefas**: Formulário modal com título, descrição, status e prioridade
- **Listar tarefas**: Visualização em quadro Kanban com 3 colunas
- **Editar tarefas**: Modo de edição através do modal
- **Excluir tarefas**: Remoção de tarefas com confirmação de estado
- **Alterar status**: Atualização do status entre `todo`, `doing` e `done`
- **Mover tarefas entre colunas**: Mudança de status através da edição
- **Persistência dos dados**: Armazenamento em SQLite com timestamps automáticos
- **Prioridades**: Visualização por cor na borda lateral dos cartões
  - Alta: Vermelho
  - Média: Amarelo
  - Baixa: Verde
- **Tratamento de erros**: Validação de entrada e mensagens amigáveis

## 🏗️ Arquitetura

```
React (Vite) → Fetch API → API REST (Gin) → Go Handlers → Repository Pattern → SQLite
```

Fluxo das requisições:
1. Interface React aciona métodos do serviço `api.js`
2. Requisições HTTP para `http://localhost:8080/api/tasks`
3. Middleware CORS libera origem `http://localhost:5173`
4. Handlers validam entrada e acionam repositórios
5. Repositórios executam SQL no banco `kanban.db`

## 📁 Estrutura

```
Mini_Kanban/
├── Back_End/
│   └── go/
│       ├── cmd/
│       │   └── main.go              # Entrypoint, conexão DB, CORS, servidor
│       ├── internal/
│       │   ├── handlers/
│       │   │   └── task_handler.go  # Camada HTTP (controllers)
│       │   ├── models/
│       │   │   └── task.go          # Structs Task, CreateTaskInput, UpdateTaskInput
│       │   ├── repository/
│       │   │   └── task_repository.go  # Camada de persistência SQL
│       │   └── routes/
│       │       └── routes.go        # Agrupamento /api/tasks + verbos HTTP
│       ├── go.mod
│       ├── go.sum
│       └── kanban.db                # Criado automaticamente ao rodar
├── Front_End/
│   └── react/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   │   ├── Mini_Kanban_.png
│       │   │   └── types/Task.js
│       │   ├── componnets/
│       │   │   ├── Header/          # Logo e cabeçalho estilizado
│       │   │   ├── TaskCard/        # Cartão com borda de prioridade
│       │   │   ├── TaskModal/       # Modal de criação/edição
│       │   │   ├── kanbanBoard/     # Container do quadro
│       │   │   └── kanbanClumn/     # Coluna com lista de tarefas
│       │   ├── services/
│       │   │   └── api.js           # Cliente Fetch (CRUD /api/tasks)
│       │   ├── types/
│       │   │   └── Task.js
│       │   ├── App.jsx
│       │   ├── App.css
│       │   ├── index.css
│       │   └── main.jsx
│       ├── index.html
│       ├── vite.config.js
│       ├── eslint.config.js
│       ├── package.json
│       └── package-lock.json
└── README.md
```

## ⚙️ Como executar

### Pré-requisitos
- Go >= 1.26
- Node.js >= 18 (recomendado LTS)
- npm

### Backend

```bash
cd Back_End/go
go mod download
go run ./cmd
```

Saída esperada:
```
Banco de dados conectado.
Servidor rodando em http://localhost:8080
```

> O arquivo `kanban.db` será criado automaticamente no diretório `Back_End/go/` na primeira execução, com a tabela `tasks` inicializada.

### Frontend (em outro terminal)

```bash
cd Front_End/react
npm install
npm run dev
```

Saída esperada:
```
  ➜  Local:   http://localhost:5173/
```

Abra `http://localhost:5173` no navegador.

### Build para produção (Frontend)

```bash
cd Front_End/react
npm run build
npm run preview
```

## 🌐 API Endpoints

Base URL: `http://localhost:8080/api`

| Método | Rota          | Descrição               | Body (JSON)                                         |
|--------|---------------|-------------------------|-----------------------------------------------------|
| GET    | `/tasks`      | Lista todas as tarefas  | —                                                   |
| GET    | `/tasks/:id`  | Busca uma tarefa por ID | —                                                   |
| POST   | `/tasks`      | Cria nova tarefa        | `{ title*, description, status, priority }`         |
| PUT    | `/tasks/:id`  | Atualiza tarefa         | `{ title*, description, status, priority }`         |
| DELETE | `/tasks/:id`  | Remove tarefa           | —                                                   |

\* Campo obrigatório

### Valores padrão
- `status`: `"todo"` (opções: `todo`, `doing`, `done`)
- `priority`: `"medium"` (opções: `high`, `medium`, `low`)

### Exemplo de Requisição - Criar Tarefa

```bash
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Implementar login",
    "description": "Adicionar autenticação JWT",
    "status": "doing",
    "priority": "high"
  }'
```

### Exemplo de Resposta

```json
{
  "id": 1,
  "title": "Implementar login",
  "description": "Adicionar autenticação JWT",
  "status": "doing",
  "priority": "high",
  "created_at": "2026-08-14T14:00:00Z",
  "updated_at": "2026-08-14T14:00:00Z"
}
```

## 🎨 Design Visual

Inspirado no Trello com foco em UX/UI moderna:

- **Header**: Fundo escuro `rgba(0,0,0,0.3)` com logo destacado (160px desktop / 120px mobile)
- **Fundo da aplicação**: Azul sólido estilo Trello
- **Colunas**: Cinza `#ebecf0` com cantos arredondados
- **Cartões**:
  - Borda lateral colorida conforme prioridade (Vermelho/Amarelo/Verde)
  - Sombra sutil e elevação no hover
- **Modal de Tarefa**: Glassmorphism com animações suaves
- **Responsividade**: Layout adaptativo para mobile e desktop

## 🔐 Segurança e Validações

- Middleware CORS configurado apenas para `http://localhost:5173`
- Verbos HTTP restritos: `GET, POST, PUT, DELETE, OPTIONS`
- Headers permitidos: `Content-Type, Authorization`
- Binding/validação de JSON com Gin (campo `title` obrigatório)
- Tratamento de erros com mensagens em português
- IDs inválidos retornam `400 Bad Request`
- Registros inexistentes retornam `404 Not Found`

## 📝 Licença

Projeto desenvolvido como desafio técnico Fullstack.
