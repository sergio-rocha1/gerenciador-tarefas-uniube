import React, { createContext, useContext, useReducer, useEffect } from 'react';

export const FILTROS = {
  TODAS: 'TODAS',
  CONCLUIDAS: 'CONCLUIDAS',
  PENDENTES: 'PENDENTES',
};

const CHAVE_STORAGE = 'gerenciador-de-tarefas';

const estadoInicial = {
  tarefas: [],
  filtro: FILTROS.TODAS,
};

function carregarEstado() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    if (!salvo) return estadoInicial;

    const dados = JSON.parse(salvo);
    return {
      tarefas: Array.isArray(dados.tarefas) ? dados.tarefas : [],
      filtro: dados.filtro || FILTROS.TODAS,
    };
  } catch {
    return estadoInicial;
  }
}

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function tarefasReducer(estado, acao) {
  switch (acao.type) {
    case 'ADICIONAR_TAREFA': {
      const nome = acao.payload.trim();
      if (!nome) return estado;

      const novaTarefa = {
        id: gerarId(),
        nome,
        concluida: false,
        criadaEm: new Date().toISOString(),
        concluidaEm: null,
      };

      return { ...estado, tarefas: [...estado.tarefas, novaTarefa] };
    }

    case 'ALTERNAR_TAREFA':
      return {
        ...estado,
        tarefas: estado.tarefas.map((tarefa) => {
          if (tarefa.id !== acao.payload) return tarefa;
          const concluida = !tarefa.concluida;
          return {
            ...tarefa,
            concluida,
            concluidaEm: concluida ? new Date().toISOString() : null,
          };
        }),
      };

    case 'REMOVER_TAREFA':
      return {
        ...estado,
        tarefas: estado.tarefas.filter((t) => t.id !== acao.payload),
      };

    case 'DEFINIR_FILTRO':
      return { ...estado, filtro: acao.payload };

    default:
      return estado;
  }
}

const TarefasContext = createContext(null);

export function TarefasProvider({ children }) {
  const [estado, dispatch] = useReducer(
    tarefasReducer,
    estadoInicial,
    carregarEstado
  );

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado));
  }, [estado]);

  const valor = {
    tarefas: estado.tarefas,
    filtro: estado.filtro,
    adicionarTarefa: (nome) => dispatch({ type: 'ADICIONAR_TAREFA', payload: nome }),
    alternarTarefa: (id) => dispatch({ type: 'ALTERNAR_TAREFA', payload: id }),
    removerTarefa: (id) => dispatch({ type: 'REMOVER_TAREFA', payload: id }),
    definirFiltro: (filtro) => dispatch({ type: 'DEFINIR_FILTRO', payload: filtro }),
  };

  return (
    <TarefasContext.Provider value={valor}>{children}</TarefasContext.Provider>
  );
}

export function useTarefas() {
  return useContext(TarefasContext);
}
