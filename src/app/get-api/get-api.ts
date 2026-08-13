import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-get-api',
  templateUrl: './get-api.html',
  styleUrl: './get-api.css',
})
export class GetApi implements OnInit {

  todoList = signal<Todo[]>([]);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getTodos();
  }

  getTodos(): void {
    console.log('Calling API');

    this.http
      .get<Todo[]>('https://jsonplaceholder.typicode.com/todos')
      .subscribe({
        next: (data) => {
          console.log('Todos:', data.length);
          this.todoList.set(data);
        },
        error: (error) => {
          console.error('API error:', error);
        }
      });
  }
}