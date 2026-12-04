# Hertz | Gestão SST

Sistema web de Gestão de Segurança do Trabalho (SST / SESMT): controle de treinamentos, ASO, certificações e requisitos legais.

## Como rodar

```bash
cd gestao-sst
npm install
npm run dev      # desenvolvimento em http://localhost:5173
npm run build    # gera a versão de produção em dist/
```

## Funcionalidades

- **Visão geral**: indicadores clicáveis (Vencidos, A vencer em 30 dias, Em dia, Total de registros, Colaboradores), resumo da ficha individual, gestão completa com filtros e ranking de pendências.
- **Ficha individual**: abas Treinamentos / ASO / Certificações / Histórico; adicionar, editar e excluir registros; imprimir ficha; gerar carteirinha de habilitações.
- **Todos os registros**: filtros por centro de custo, tipo, situação e período de vencimento; busca; paginação; exportação CSV.
- **Pendências por área**: ranking por centro de custo e liderança, com níveis Crítico (50 ou mais), Atenção (10 ou mais) e Controlado.
- **Calendário de vencimentos**: visão mensal com a lista de vencimentos do dia.
- **Configurações**: centros de custo e lideranças, cadastro de colaboradores, catálogo de requisitos e validades, exportação e restauração da base.
- **Histórico de alterações**: toda inclusão, alteração e exclusão fica registrada.

A situação de cada registro é calculada pela data de hoje: vencimento já passado = Vencido; até 30 dias = A vencer; acima disso = Em dia.

Os dados são salvos no `localStorage` do navegador. A base inicial traz dados de exemplo (670 colaboradores e 1.016 registros), que podem ser restaurados em Configurações.
