import { Component } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from 'src/app/services/task.service';
import { Country } from 'src/app/tasks.model';

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.component.html',
  styleUrls: ['./add-task.component.css']
})
export class AddTaskComponent {
  countries: string[] = [];

  form = this.fb.group({
    title: ['', Validators.required],
    country: ['',Validators.required],
    description: ['']
  });

  constructor(private fb: FormBuilder, private service: TaskService, private router: Router) {
  }

  ngOnInit(){
    this.service.getListOfCountries().subscribe((v:Country[])=>{
        this.countries = v.map(v=> v.name.common).sort();
      })

  }

  onSubmit() {
    if (this.form.valid) {
      this.service.addTask({
        id: Date.now(),
        title: this.form.value.title!,
        description: this.form.value.description!,
        completed: false,
        country:this.form.value.country!
      });
      this.router.navigate(['/tasks']);
    }
  }
}
