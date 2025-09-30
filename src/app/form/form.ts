import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.html',
  styleUrls: ['./form.css']
})
export class FormComponent {

  @Output() onAdded = new EventEmitter<string>();
  name = '';

  onSubmit() {
    console.log('Form submitted! Name:', this.name);
    this.onAdded.emit(this.name);
    this.name = '';
  }
}
