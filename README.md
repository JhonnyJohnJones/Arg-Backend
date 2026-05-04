# 🧩 ARG Platform — Backend (NestJS)

Backend da plataforma de ARG (Alternate Reality Game) que simula a intranet e a comunidade pública de uma empresa fictícia.

Este serviço é responsável por toda a lógica de negócio, autenticação, controle de permissões e gerenciamento da progressão narrativa dos usuários.

---

## 🚀 Tecnologias Utilizadas

- **NestJS** — Framework Node.js modular e escalável
- **PostgreSQL** — Banco de dados relacional
- **Prisma ORM** — Acesso e modelagem do banco
- **JWT** — Autenticação segura
- **Redis (opcional)** — Cache e sessões
- **Docker (opcional)** — Containerização

---

## 🎯 Objetivo

Fornecer uma API robusta e segura que:

- Gerencia usuários e autenticação
- Controla permissões e acessos
- Permite criação e consumo de conteúdos (posts, arquivos, etc.)
- Suporta a progressão narrativa do ARG
- Permite inserção controlada de eventos narrativos

---

## 🧠 Conceito de Funcionamento

O backend foi projetado para suportar dois níveis de experiência:

### Camada Aplicacional
- CRUD de usuários, posts e arquivos
- Sistema de autenticação
- Controle de acesso

### Camada Narrativa
- Conteúdos ocultos e pistas
- Contas NPC com permissões especiais
- Progressão baseada em descoberta
- Desbloqueio de funcionalidades

---

## 🔐 Segurança

A API é **segura por padrão**, com foco em:

- Autenticação via JWT
- Controle de permissões (RBAC / ACL)
- Proteção de rotas com Guards
- Validação de dados (DTOs + Pipes)
- Logs de atividade
- Separação de responsabilidades por módulo

---

## 🧩 Módulos Principais

### 🔑 Auth
- Login / registro
- Geração e validação de JWT
- Refresh tokens (opcional)

### 👤 Users
- Gerenciamento de usuários
- Perfis
- Controle de status e permissões

### 🧑‍💼 NPCs
- Contas controladas pelo sistema
- Credenciais desbloqueáveis
- Integração com progressão narrativa

### 📝 Posts
- Criação e edição
- Comentários
- Conteúdos públicos/privados
- Suporte a pistas ocultas

### 📁 Files
- Upload e armazenamento
- Controle de acesso
- Metadados ocultos

### 🔐 Permissions
- Sistema de roles e permissões
- Controle granular de acesso

### 🧩 Narrative
- Eventos narrativos
- Flags de progresso
- Sistema de desbloqueio
- Gatilhos (triggers)

---

## 🏗️ Estrutura do Projeto
```
src/
│
├── modules/
│ ├── auth/
│ ├── users/
│ ├── npcs/
│ ├── posts/
│ ├── files/
│ ├── permissions/
│ └── narrative/
│
├── common/
│ ├── guards/
│ ├── decorators/
│ ├── interceptors/
│ ├── filters/
│ └── utils/
│
├── config/
│
└── main.ts

prisma/
├── schema.prisma
```

---

## 🔄 Fluxo de Progressão (Backend)

1. Usuário autenticado acessa conteúdos básicos
2. Interações são registradas
3. Sistema avalia condições de progresso
4. Novas permissões ou acessos são liberados
5. Eventos narrativos podem ser ativados

---

## ⚙️ Instalação

```bash
npm install
```

---

## 🛠️ Configuração

Crie um arquivo `.env`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/arg_db
JWT_SECRET=your_secret_key
REDIS_URL=redis://localhost:6379
PORT=3000
```

---

## 🗄️ Banco de Dados

### Principais entidades:

- **User**
- **Role**
- **Permission**
- **Post**
- **Comment**
- **File**
- **Npc**
- **NarrativeEvent**
- **ProgressFlag**

---

## 🔧 Prisma

### Gerar cliente:
```bash
npx prisma generate
```

### Rodar migrations:
```bash
npx prisma migrate dev
```

### Sincronizar banco existente:
```bash
npx prisma db pull
```

---

## ▶️ Execução

```bash
npm run start:dev
```

---

## 📡 API

A API segue padrão REST:

- `GET /users`
- `POST /auth/login`
- `GET /posts`
- `POST /files/upload`
- etc.

---

## 🧪 Futuras Melhorias

- WebSockets para eventos em tempo real
- Sistema de auditoria completo
- Engine de puzzles
- Integração com serviços externos (e-mail fictício, etc.)
- Cache avançado com Redis

---

## ⚠️ Observações

- Elementos narrativos não devem ser expostos diretamente na API
- Toda lógica de desbloqueio deve ser controlada no backend
- Evitar hardcode de pistas — usar configuração dinâmica
- Manter separação clara entre lógica de negócio e narrativa

---

## 📌 Status

🚧 Em desenvolvimento