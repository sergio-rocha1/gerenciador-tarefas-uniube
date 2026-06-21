# Gerenciador de Tarefas

Aplicação React para adicionar tarefas, marcá-las como concluídas e filtrá-las por status.

## Como rodar

```bash
yarn
yarn start
```

A aplicação abre em http://localhost:3000.

## Estrutura

- `src/App.js` — formulário de cadastro e filtros
- `src/components/ListaDeTarefas.js` — lista filtrada
- `src/components/Tarefa.js` — item da lista
- `src/context/TarefasContext.js` — estado das tarefas (Context + useReducer), com persistência em localStorage
