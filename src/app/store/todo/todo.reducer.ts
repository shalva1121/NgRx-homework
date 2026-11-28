import { createFeature, createReducer, on } from '@ngrx/store';
import { TodoItem } from './todo.model';
import * as TodoActions from './todo.actions';

export interface TodoState {
  todos: TodoItem[];
  nextId: number;
}

export const initialTodoState: TodoState = {
  todos: [],
  nextId: 1,
};

export const todoFeature = createFeature({
  name: 'todo',
  reducer: createReducer(
    initialTodoState,
    on(TodoActions.addTodo, (state, { title }) => ({
      todos: [...state.todos, { id: state.nextId, title, completed: false }],
      nextId: state.nextId + 1,
    })),
    on(TodoActions.toggleTodo, (state, { id }) => ({
      ...state,
      todos: state.todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    })),
    on(TodoActions.deleteTodo, (state, { id }) => ({
      ...state,
      todos: state.todos.filter((t) => t.id !== id),
    })),
  ),
});

// Auto-generated selector for `todos`
export const { selectTodos } = todoFeature;
