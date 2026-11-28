import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { TodoItem } from '../store/todo/todo.model';
import { addTodo, deleteTodo, toggleTodo } from '../store/todo/todo.actions';
import { selectTodos } from '../store/todo/todo.reducer';

@Component({
  selector: 'app-todo',
  imports: [NgFor, NgIf, AsyncPipe, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  todos$: Observable<TodoItem[]>;
  newTitle = '';

  constructor(private store: Store) {
    this.todos$ = this.store.select(selectTodos);
  }

  add(): void {
    const title = this.newTitle.trim();
    if (!title) return;
    this.store.dispatch(addTodo({ title }));
    this.newTitle = '';
  }

  toggle(id: number): void {
    this.store.dispatch(toggleTodo({ id }));
  }

  trackById(_: number, todo: TodoItem): number {
    return todo.id;
  }

  remove(id: number): void {
    this.store.dispatch(deleteTodo({ id }));
  }
}
