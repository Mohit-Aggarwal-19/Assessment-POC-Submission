import { Injectable } from '@angular/core';
import { Country, Task } from '../tasks.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  constructor(private http:HttpClient) { }

  private tasks: Task[] = [];
  countries: string[] = [];

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(task: Task): void {
    this.tasks.push(task);
  }

  toggleTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
  }

  getListOfCountries():Observable<any>{
    return this.http.get('https://restcountries.com/v3.1/independent?status=true&fields=name')
  }
}
