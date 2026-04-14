# Teste Tecnico Blux

## Stack

- Backend: ASP.NET Core 8, EF Core com SQLite, JWT, Swagger
- Frontend: React, TypeScript, Vite e Vitest

## Arquitetura

O backend foi organizado em camadas:

- `backend/GestaoEquipamentos.Core`
  Dominio, DTOs, interfaces, servicos e regras de negocio.
- `backend/GestaoEquipamentos.Data`
  `DbContext`, configuracoes do EF Core, repositorios e carga inicial.
- `backend/GestaoEquipamentos.Api`
  Controllers, configuracao de autenticacao JWT, middleware e bootstrap da aplicacao.

O `frontend`, usando React com TypeScript e consumindo a API REST.

## Regras de negocio

- Usuario precisa estar autenticado para acessar equipamentos e relatorios
- Numero de serie deve ser unico
- Status deve ser valido: `Ativo`, `Inativo` ou `Manutencao`
- Data de aquisicao nao pode ser futura

## Como rodar

### Backend

1. Entre na pasta `backend/GestaoEquipamentos.Api`
2. Execute `dotnet restore`
3. Execute `dotnet run`

API: `http://localhost:5000`  
Swagger: `http://localhost:5000/swagger`

No Swagger, use o botao `Authorize` e informe o token JWT no formato `Bearer {token}`.

Usuario inicial:

- email: `admin@equipmanager.com`
- senha: `admin123`

### Frontend

1. Entre na pasta `frontend`
2. Execute `npm install`
3. Execute `npm run dev`

Aplicacao: `http://localhost:5173`

Se quiser mudar a URL da API, crie `frontend/.env` com:

```env
VITE_API_URL=http://localhost:5000
```

## Como testar

### Backend

1. Entre na pasta raiz do projeto
2. Execute `dotnet test .\backend\GestaoEquipamentos.Tests\GestaoEquipamentos.Tests.csproj`

### Frontend

1. Entre na pasta `frontend`
2. Execute `npm install`
3. Execute `npm run test`

## Endpoints principais

- `POST /api/autenticacao/login`
- `POST /api/autenticacao/esqueci-senha`
- `POST /api/autenticacao/redefinir-senha`
- `GET /api/equipamentos/lista`
- `GET /api/equipamentos`
- `GET /api/equipamentos/{id}`
- `POST /api/equipamentos`
- `PUT /api/equipamentos/{id}`
- `DELETE /api/equipamentos/{id}`
- `GET /api/relatorios`

## Decisoes tecnicas

- A separacao em `Core`, `Data` e `Api` reduz acoplamento e deixa a manutencao mais clara
- O `ApiController` foi aproveitado para simplificar os controllers, removendo atributos desnecessarios em `POST` e `PUT`
- As regras de negocio ficam centralizadas nos servicos, e erros de dominio sao tratados por middleware
- A recuperacao de senha ficou em uma tela dedicada para deixar o login mais limpo e mais proximo de um fluxo real
- A listagem de equipamentos suporta busca textual, filtro por status e ordenacao por nome, tipo, numero de serie, data de aquisicao e status
- O Swagger foi configurado com suporte a Bearer JWT para facilitar validacao manual da API
- Os servicos registram logs de autenticacao, CRUD e geracao de relatorios para melhorar rastreabilidade
- O relatorio foi simplificado para CSV apenas, conforme a necessidade atual
- Foram adicionados testes unitarios no backend e testes de interface no frontend para cobrir cenarios criticos
- O SQLite simplifica a execucao local do teste
- O hash de senha usa PBKDF2 nativo do .NET
