# 📦 EstoqueApp — MVP

Sistema de Controle de Estoque construído como **MVP (Minimum Viable Product)** para demonstrar o fluxo completo de gestão de inventário: cadastro de produtos, consulta em grid com filtros, e movimentações de entrada/saída.

## 🎯 Propósito

Este projeto foi desenvolvido como um **MVP funcional** para validar a viabilidade de um sistema de estoque com as seguintes premissas:

- **Sem backend** — toda lógica roda no navegador (estado em memória + dados mock)
- **Zero dependências externas** — não requer banco de dados, API ou servidor adicional
- **Foco em usabilidade** — interface limpa com feedback visual imediato
- **Pronto para evoluir** — arquitetura preparada para substituir o estado em memória por uma API real

## 🧱 Stack

| Tecnologia | Finalidade |
|---|---|
| **Vite + React** | Bundler e framework |
| **Ant Design** | Componentes de UI (tabela, formulários, modais, notificações) |
| **React Router** | Navegação entre páginas com proteção de rotas |
| **Context API + useReducer** | Gerenciamento de estado em memória |

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

### Credenciais de teste

| Usuário | Senha | Perfil |
|---|---|---|
| `admin` | `admin` | Administrador |
| `user` | `user` | Usuário Padrão |

## 📐 Funcionalidades (escopo MVP)

### Autenticação
- Login mock com validação de credenciais
- Proteção de rotas (redireciona para `/login` se não autenticado)

### Dashboard (`/dashboard`)
- Cards com totais: produtos cadastrados, estoque baixo, entradas/saídas do mês
- Tabela de alerta com produtos em estoque crítico (qtd ≤ estoque mínimo)

### Produtos (`/produtos`)
- Grid com paginação, ordenação por coluna e busca textual
- Filtros por categoria e status (Ativo, Inativo, Descontinuado)
- CRUD completo via modal:
  - **Cadastrar**: formulário com validação (nome, categoria, qtd, preço, etc.)
  - **Editar**: altera dados do produto
  - **Excluir**: com confirmação (Popconfirm)
  - **Duplicar**: cria cópia rápida do produto
- Status visual com tags coloridas (verde/ativo, vermelho/descontinuado)
- Preço formatado em R$

### Movimentações (`/movimentacoes`)
- Histórico completo com data/hora, tipo (entrada/saída), quantidade e saldo
- Registro de nova movimentação com vínculo ao produto
- Validação de estoque: impede saída maior que o disponível
- Atualização automática da quantidade do produto ao registrar

## 🗂️ Estrutura do projeto

```
src/
├── components/
│   ├── Dashboard/        # StatCard, LowStockAlert
│   ├── Layout/           # Sidebar, AppLayout
│   ├── Movimentacao/     # MovimentacaoForm
│   └── Produto/          # ProdutoForm, ProdutoGrid
├── contexts/
│   ├── AuthContext.jsx    # Estado de autenticação
│   └── EstoqueContext.jsx # Estado do estoque (produtos + mov.)
├── pages/
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── Movimentacoes.jsx
│   └── Produtos.jsx
├── App.jsx               # Rotas + providers
└── main.jsx              # Entry point
```

## 📄 Licença

MIT
