import React, { useState } from 'react';
import { useTarefas, FILTROS } from './context/TarefasContext';
import ListaDeTarefas from './components/ListaDeTarefas';

const botoesFiltro = [
  { chave: FILTROS.TODAS, rotulo: 'Todas' },
  { chave: FILTROS.PENDENTES, rotulo: 'Pendentes' },
  { chave: FILTROS.CONCLUIDAS, rotulo: 'Concluídas' },
];

function App() {
  const { tarefas, filtro, adicionarTarefa, definirFiltro } = useTarefas();
  const [texto, setTexto] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    adicionarTarefa(texto);
    setTexto('');
  }

  const pendentes = tarefas.filter((t) => !t.concluida).length;
  const concluidas = tarefas.length - pendentes;

  return (
    <div className="app">
      <header className="app__cabecalho">
        <h1>Gerenciador de Tarefas</h1>
        <p className="app__resumo">
          {tarefas.length} tarefa(s), {pendentes} pendente(s) e {concluidas} concluída(s)
        </p>
      </header>

      <form className="formulario" onSubmit={handleSubmit}>
        <input
          className="formulario__input"
          type="text"
          placeholder="Digite o nome da tarefa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <button className="formulario__botao" type="submit">
          Adicionar
        </button>
      </form>

      <nav className="filtros">
        {botoesFiltro.map(({ chave, rotulo }) => (
          <button
            key={chave}
            type="button"
            className={
              filtro === chave
                ? 'filtros__botao filtros__botao--ativo'
                : 'filtros__botao'
            }
            onClick={() => definirFiltro(chave)}
          >
            {rotulo}
          </button>
        ))}
      </nav>

      <ListaDeTarefas />
    </div>
  );
}

export default App;
