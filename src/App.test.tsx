import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

const mockTodos = [
  { userId: 1, id: 1, title: 'delectus aut autem', completed: false },
  { userId: 1, id: 2, title: 'quis ut nam facilis', completed: true },
  { userId: 1, id: 3, title: 'fugiat veniam minus', completed: false },
];

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () => Promise.resolve(mockTodos),
    })
  ) as jest.Mock;
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('shows loading state before todos are fetched', () => {
  render(<App />);
  expect(screen.getByTestId('loading-indicator')).toHaveTextContent('Loading...');
});

test('renders a checkbox for each todo using data-testid', async () => {
  render(<App />);

  await waitFor(() => {
    expect(screen.getByTestId('todo-list')).toBeInTheDocument();
  });

  for (const todo of mockTodos) {
    const checkbox = screen.getByTestId(`todo-checkbox-${todo.id}`);
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toHaveAttribute('type', 'checkbox');
  }
});

test('checkboxes reflect the completed status of each todo', async () => {
  render(<App />);

  await waitFor(() => {
    expect(screen.getByTestId('todo-list')).toBeInTheDocument();
  });

  expect(screen.getByTestId('todo-checkbox-1')).not.toBeChecked();
  expect(screen.getByTestId('todo-checkbox-2')).toBeChecked();
  expect(screen.getByTestId('todo-checkbox-3')).not.toBeChecked();
});

test('renders the correct number of todo items', async () => {
  render(<App />);

  await waitFor(() => {
    expect(screen.getByTestId('todo-list')).toBeInTheDocument();
  });

  for (const todo of mockTodos) {
    expect(screen.getByTestId(`todo-item-${todo.id}`)).toBeInTheDocument();
  }
});
