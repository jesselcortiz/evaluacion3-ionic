import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage implements OnInit {

  newTask: string = '';

  constructor(public todoService: TodoService) {}

  ngOnInit() {
    this.todoService.loadTasks();
  }

  addTask() {
    if (this.newTask.trim() !== '') {
      this.todoService.addTask(this.newTask);
      this.newTask = '';
    }
  }

  deleteTask(index: number) {
    this.todoService.deleteTask(index);
  }
}
