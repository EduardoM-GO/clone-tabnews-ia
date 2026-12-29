# Contexto e Diretrizes do Projeto: clone-tabnews-ia

## Visão Geral

- **Objetivo**: Implementação do [TabNews](https://tabnews.com.br) (inspirado no Curso.dev) utilizando agentes de IA.
- **Stack Principal**: Next.js (App Router + Turbopack), React e JavaScript (ES Modules).
- **Deploy**: Contínuo na Vercel a partir da branch `main`.

## Convenções e Regras

1. **Simplicidade e Código Mínimo**: Manter a implementação mais simples possível, sem código, dependências ou abstrações desnecessárias.
2. **Convenções Modernas do Next.js**:
   - Utilizar o **App Router** (`app/`).
   - Priorizar **React Server Components (RSC)** por padrão, utilizando `"use client"` apenas quando interatividade no cliente for estritamente necessária.
   - Utilizar sintaxe de **ES Modules** (`import`/`export`), mantendo o `package.json` compatível com ESM no Turbopack (sem `"type": "commonjs"`).
3. **Testes E2E Obrigatórios**:
   - Toda rota da aplicação (páginas e endpoints de API) precisa de um teste E2E em `tests/` que acesse o servidor e o banco de dados de verdade (sem mocks de banco).
4. **Qualidade e Deploy**:
   - Validar alterações com `npm test`, `npm run lint` e `npm run format:check` antes de enviar commits para a branch `main`.
5. **Fluxo de Trabalho (GitHub Flow)**:
   - Seguir o **GitHub Flow** para todas as alterações: criar uma nova branch sempre partindo da `main` atualizada, abrir um Pull Request e fazer o merge na `main`.
   - Após o merge do Pull Request, atualizar a `main` local e apagar tanto a branch local quanto a branch remota.

## Comandos Principais

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Executa o build de produção.
- `npm start`: Inicia o servidor de produção.
- `npm test`: Executa o build de produção e a suíte de testes E2E com Vitest.
- `npm run services:up`: Sobe os serviços locais no Docker (PostgreSQL).
- `npm run services:stop`: Pausa os serviços locais mantendo os dados.
- `npm run services:down`: Derruba e remove os containers locais.
