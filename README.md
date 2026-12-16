# Estruturador de Dados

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
npm ci
npm run dev
```

Para gerar a build: `npm run build`.

## Organização
- `src/app/App.tsx`: aplicação.
- `src/app/components/`: módulos e componentes.
- `guidelines/`: orientações do projeto.
- `ATTRIBUTIONS.md`: créditos de terceiros.

## Roadmap
Validar persistência, importação de dados, integração real de serviços e testes antes de utilizar com informações de clientes.

**Autor:** Diogo Alessandro de Paula.

## Limites da demonstração

O painel utiliza dados de exemplo. A busca de arquivos filtra os itens fictícios; nenhum arquivo é carregado, processado ou transmitido. O assistente demonstra a interface de comandos, sem acesso a modelos de IA. Não registre informações reais. A branch de revisão inclui um lockfile npm v3 obtido de um manifesto idêntico (conferido por hash Git); a instalação com `npm ci` e a build integral ainda precisam ser executadas e validadas. Antes de integrar esta revisão, validar a build e os fluxos de navegação em navegador, inclusive acessibilidade e estados vazios.
