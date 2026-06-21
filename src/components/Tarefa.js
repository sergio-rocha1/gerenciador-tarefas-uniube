import React from 'react';
import { useTarefas } from '../context/TarefasContext';

function formatarDataHora(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function Tarefa({ tarefa }) {
  const { alternarTarefa, removerTarefa } = useTarefas();

  return (
    <li className={'tarefa' + (tarefa.concluida ? ' tarefa--concluida' : '')}>
      <div className="tarefa__conteudo">
        <label className="tarefa__rotulo">
          <input
            type="checkbox"
            className="tarefa__checkbox"
            checked={tarefa.concluida}
            onChange={() => alternarTarefa(tarefa.id)}
          />
          <span className="tarefa__nome">{tarefa.nome}</span>
        </label>

        <div className="tarefa__rodape">
          <span
            className={
              'badge ' +
              (tarefa.concluida ? 'badge--concluida' : 'badge--pendente')
            }
          >
            {tarefa.concluida ? 'Concluída' : 'Pendente'}
          </span>

          <span className="tarefa__datas">
            <span className="tarefa__data">
              Criada em: {formatarDataHora(tarefa.criadaEm)}
            </span>
            {tarefa.concluida && (
              <span className="tarefa__data">
                Concluída em: {formatarDataHora(tarefa.concluidaEm)}
              </span>
            )}
          </span>
        </div>
      </div>

      <button
        type="button"
        className="tarefa__remover"
        onClick={() => removerTarefa(tarefa.id)}
        title="Remover tarefa"
      >
        ✕
      </button>
    </li>
  );
}

export default Tarefa;
