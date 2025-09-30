import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Demo } from './demo/demo';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormComponent } from './form/form';
import { List } from './list/list';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormComponent,FormsModule,List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  date = new Date();
  currency = 1000
  user={
    name:'Bose',
    age:22
  }

  nameList:string[]=[];

  handleOnAdded(name: string) {
    console.log('Name added to App component:', name);
    // You can add logic here to handle the added name, e.g., update a list
    this.nameList.push(name);
  }
  protected readonly title = signal('my-app');
}
