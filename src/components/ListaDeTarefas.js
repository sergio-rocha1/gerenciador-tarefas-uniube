import React from 'react';
import { useTarefas, FILTROS } from '../context/TarefasContext';
import Tarefa from './Tarefa';

function ListaDeTarefas() {
  const { tarefas, filtro } = useTarefas();

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === FILTROS.CONCLUIDAS) return tarefa.concluida;
    if (filtro === FILTROS.PENDENTES) return !tarefa.concluida;
    return true;
  });

  if (tarefas.length === 0) {
    return <p className="lista__vazia">Nenhuma tarefa cadastrada.</p>;
  }

  if (tarefasFiltradas.length === 0) {
    return <p className="lista__vazia">Nenhuma tarefa neste filtro.</p>;
  }

  return (
    <ul className="lista">
      {tarefasFiltradas.map((tarefa) => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default ListaDeTarefas;
