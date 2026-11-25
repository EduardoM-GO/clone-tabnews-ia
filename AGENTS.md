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
3. **Qualidade e Deploy**:
   - Validar alterações com `npm run build` antes de enviar commits para a branch `main`.

## Comandos Principais

- `npm run dev`: Inicia o servidor de desenvolvimento.
- `npm run build`: Executa o build de produção.
- `npm start`: Inicia o servidor de produção.
