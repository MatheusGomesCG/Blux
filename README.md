# Gestao de Equipamentos - Teste Tecnico Blux

Aplicacao fullstack para gestao de equipamentos com autenticacao JWT, CRUD completo, filtros, paginacao e exportacao de relatorio em CSV.

## Stack Tecnologica

### Backend (.NET 8)

- ASP.NET Core 8 para a API REST
- Entity Framework Core 8 com SQLite
- JWT Bearer Authentication
- Swagger com Swashbuckle
- Logging com `ILogger`
- xUnit para testes automatizados

### Frontend (React 18 + TypeScript)

- Vite 5
- React Router 6
- TanStack Query 5
- Zustand com persistencia em `localStorage`
- Axios com interceptor para o token JWT
- Zod para validacao dos formularios
- Vitest + Testing Library
- CSS customizado

## Como Executar

### Pre-requisitos

- .NET 8 SDK
- Node.js 18+

### Backend

```bash
cd backend/GestaoEquipamentos.Api
dotnet restore
dotnet run
```

API: `http://localhost:5000`  
Swagger: `http://localhost:5000/swagger`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicacao: `http://localhost:5173`

### Testes

Backend:

```bash
dotnet test .\backend\GestaoEquipamentos.Tests\GestaoEquipamentos.Tests.csproj
```

Frontend:

```bash
cd frontend
npm run test
```

## Credenciais de Acesso

| Campo | Valor |
| --- | --- |
| E-mail | `admin@equipmanager.com` |
| Senha | `admin123` |

## Funcionalidades

### 1. Autenticacao

- Login com e-mail e senha, retornando JWT para acesso as rotas protegidas.
- Sessao persistida no frontend com Zustand e `localStorage`.
- Pagina dedicada para recuperacao de senha.
- Fluxo de recuperacao mockado com geracao de token e redefinicao de senha.

### 2. Gestao de Equipamentos

- Cadastro de equipamento por modal.
- Edicao de equipamento por modal com dados pre-carregados.
- Exclusao com modal de confirmacao.
- Listagem com paginacao.
- Busca textual por nome, tipo ou numero de serie.
- Filtro por status.
- Ordenacao por nome, tipo, numero de serie, data de aquisicao e status.

### 3. Relatorios

- Visualizacao dos equipamentos em tela.
- Exportacao do relatorio em CSV.

## Regras de Negocio

| Regra | Implementacao |
| --- | --- |
| Usuario autenticado | Endpoints protegidos com `[Authorize]` |
| Numero de serie unico | Validacao na camada de servico antes de salvar |
| Status valido | Valores controlados no frontend e validados no backend |
| Data de aquisicao nao pode ser futura | Validacao no frontend e no backend |

## Arquitetura do Backend

Estrutura em projetos separados para manter responsabilidades isoladas:

```text
backend/
├── GestaoEquipamentos.Api/    # Controllers, configuracao, middleware e bootstrap
├── GestaoEquipamentos.Core/   # DTOs, interfaces, servicos, entidades e regras
├── GestaoEquipamentos.Data/   # DbContext, repositorios, configuracoes e seed
└── GestaoEquipamentos.Tests/  # Testes unitarios
```

Pontos principais:

- Controllers enxutos, delegando regras para servicos.
- Repositorios isolam o acesso ao EF Core.
- Middleware centraliza o tratamento de excecoes.
- JWT e Swagger configurados na API para validacao manual.

## Arquitetura do Frontend

A estrutura foi organizada por dominio e responsabilidade:

```text
frontend/src/
├── api/                    # Cliente Axios e modulos de autenticacao, equipamentos e relatorios
├── components/
│   ├── equipamentos/       # Tabela, filtros, formulario e modais
│   ├── layout/             # LayoutAplicacao e BarraNavegacao
│   └── ui/                 # Componentes base reutilizaveis
├── hooks/                  # useAutenticacao e useEquipamentos
├── pages/
│   ├── autenticacao/       # PaginaLogin e PaginaRecuperarSenha
│   ├── equipamentos/       # PaginaEquipamentos
│   └── relatorios/         # PaginaRelatorios
├── router/                 # RotasAplicacao e RotaProtegida
├── schemas/                # Validacoes com Zod
├── store/                  # Estado de autenticacao
└── types/                  # Tipos de dominio
```

## Endpoints Principais

| Metodo | Endpoint | Auth | Descricao |
| --- | --- | --- | --- |
| `POST` | `/api/autenticacao/login` | Nao | Login |
| `POST` | `/api/autenticacao/esqueci-senha` | Nao | Gerar token de recuperacao |
| `POST` | `/api/autenticacao/redefinir-senha` | Nao | Redefinir senha |
| `GET` | `/api/equipamentos/lista` | Sim | Listagem simples para relatorio |
| `GET` | `/api/equipamentos` | Sim | Listagem paginada com filtros |
| `GET` | `/api/equipamentos/{id}` | Sim | Buscar equipamento por id |
| `POST` | `/api/equipamentos` | Sim | Cadastrar equipamento |
| `PUT` | `/api/equipamentos/{id}` | Sim | Atualizar equipamento |
| `DELETE` | `/api/equipamentos/{id}` | Sim | Excluir equipamento |
| `GET` | `/api/relatorios` | Sim | Baixar relatorio CSV |

## Variaveis de Ambiente

Frontend:

```env
VITE_API_URL=http://localhost:5000
```

No backend, as configuracoes principais ficam em `backend/GestaoEquipamentos.Api/appsettings.json`, incluindo:

- chave JWT
- string de conexao do SQLite

## Decisoes Tecnicas

- O backend foi separado em `Api`, `Core` e `Data` para reduzir acoplamento e facilitar manutencao.
- O frontend foi reorganizado por dominio para deixar componentes, paginas e hooks mais previsiveis.
- TanStack Query foi usado para cache e sincronizacao do estado vindo da API, enquanto o Zustand ficou restrito a autenticacao.
- Criacao e edicao passaram a usar modal para aproximar a experiencia dos layouts do teste.
- O relatorio em CSV, alinhado com o fluxo final adotado nesta entrega.
