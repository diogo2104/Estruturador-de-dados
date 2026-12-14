# Arquitetura e escopo técnico

## Organização do código

src/app/App.tsx e routes.ts: composição e navegação; components: dashboard, dados, arquivos, relatórios, configurações e assistente.

## Fluxo de execução

```text
Navegador --> React e rotas --> Componentes --> Estado local e exemplos
```

## Estado da implementação

Interface demonstrativa, sem upload persistente ou IA integrada. PR #3 propõe privacidade e busca local. Lockfile npm ausente.

A descrição considera a branch principal e identifica separadamente propostas em revisão. Um pull request não comprova que uma alteração foi integrada ou testada.

## Validação para entrega

Gerar lockfile revisado em ambiente controlado, instalar dependências, executar npm run build, testar navegação e estados vazios. Não inserir documentos reais.

## Decisões de manutenção

Preservar compatibilidade e arquivos de usuários, revisar alterações por pull request quando houver impacto funcional e registrar somente resultados de testes efetivamente executados. Não incluir credenciais, dados de clientes ou artefatos de produção no repositório.
