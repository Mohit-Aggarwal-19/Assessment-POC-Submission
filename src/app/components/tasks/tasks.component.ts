import { Component } from '@angular/core';
import { TaskService } from 'src/app/services/task.service';
import { Country, Task } from 'src/app/tasks.model';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tasks = this.taskService.getTasks();
  }

  toggle(id: number) {
    this.taskService.toggleTask(id);
  }
}
