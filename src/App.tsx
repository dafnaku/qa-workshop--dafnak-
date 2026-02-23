import React, { useEffect, useState } from 'react';
import './App.css';

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: Todo[]) => {
        setTodos(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  if (loading) {
    return (
      <div className="app" data-testid="app-container">
        <p data-testid="loading-indicator">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app" data-testid="app-container">
        <p data-testid="error-message">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="app" data-testid="app-container">
      <h1 data-testid="app-title">Todo List</h1>
      <ul className="todo-list" data-testid="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item" data-testid={`todo-item-${todo.id}`}>
            <label className="todo-label" data-testid={`todo-label-${todo.id}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
                data-testid={`todo-checkbox-${todo.id}`}
              />
              <span className={todo.completed ? 'completed' : ''}>
                {todo.title}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
