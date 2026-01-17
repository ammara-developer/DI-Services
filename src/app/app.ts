import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Data } from './data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  newItem = '';
  items: string[] = [];

  constructor(private dataService: Data) {
    this.items = this.dataService.getItems();
  }

  addItem() {
    if (this.newItem.trim()) {
      this.dataService.addItem(this.newItem);
      this.newItem = '';
    }
  }
}
