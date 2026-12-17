# Estruturador de Dados

**Resumo técnico:** Interface demonstrativa de organização de dados com React e TypeScript.

**Para revisão de código:** [Arquitetura](docs/architecture-overview.md) · [Segurança](SECURITY.md) · [Revisão em andamento](https://github.com/diogo2104/Estruturador-de-dados/pull/3) · [CI](https://github.com/diogo2104/Estruturador-de-dados/actions)

**Validação (17/12/2026):** A revisão contém lockfile npm e testes isolados de busca (4/4 registrados); build, persistência e integração de IA não homologadas. As alterações do PR não equivalem a uma versão homologada.

Protótipo de interface para organização, visualização e acompanhamento de dados, desenvolvido com React e TypeScript.

## Módulos de interface
- Dashboard e indicadores.
- Dados e arquivos.
- Relatórios e configurações.
- Interface de assistente de IA.

Esses módulos representam o escopo visual encontrado no código. A presença da interface de assistente não significa que exista uma integração com um modelo de IA ou um serviço remoto.

## Tecnologias
React, TypeScript, Vite, Radix UI e Recharts.

## Executar
```sh
npm install
npm run dev
```

Para gerar a build: `npm run build`.

## Organização
- `src/app/App.tsx`: aplicação.
- `src/app/components/`: módulos e componentes.
- `guidelines/`: orientações do projeto.
- `ATTRIBUTIONS.md`: créditos de terceiros.

## Origem do design
[Protótipo original no Figma](https://www.figma.com/design/hTPiPpENn4cHq0tvdqdnkc/Intelligent-Data-Organization-Interface).

## Roadmap
Validar persistência, importação de dados, integração real de serviços e testes antes de utilizar com informações de clientes.

**Autor:** Diogo Alessandro de Paula.
