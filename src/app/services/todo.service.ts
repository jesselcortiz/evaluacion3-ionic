import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  tasks: any[] = [];

  constructor() {}

  async addTask(text: string) {
    try {
      const photo = await Camera.getPhoto({
        quality: 70,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });

      const position = await Geolocation.getCurrentPosition();

      const task = {
        text,
        photo: photo.dataUrl,
        lat: position.coords.latitude,
        lng: position.coords.longitude
      };

      this.tasks.push(task);
      console.log('Tarea creada:', task);

      await this.saveTasks();

    } catch (error) {
      console.error('Error al agregar tarea', error);
    }
  }

  async saveTasks() {
    await Preferences.set({
      key: 'tasks',
      value: JSON.stringify(this.tasks),
    });
  }

  async loadTasks() {
    const { value } = await Preferences.get({ key: 'tasks' });
    this.tasks = value ? JSON.parse(value) : [];
    console.log('Tareas cargadas:', this.tasks.length);
  }

  async deleteTask(index: number) {
    this.tasks.splice(index, 1);
    await this.saveTasks();
  }

  async importTasks() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
      const data = await response.json();

      data.forEach((item: any) => {
        this.tasks.push({
          text: item.title,
          photo: null,
          lat: null,
          lng: null
        });
      });

      await this.saveTasks();
      console.log('Tareas importadas desde API');

    } catch (error) {
      console.error('Error al importar tareas', error);
    }
  }
}
