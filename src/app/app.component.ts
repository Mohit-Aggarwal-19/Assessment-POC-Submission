import { Component } from '@angular/core';
import { TaskService } from './services/task.service';
import { Country } from './tasks.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'assessment-poc-submission';
}
