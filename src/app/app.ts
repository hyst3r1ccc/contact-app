import { Component } from '@angular/core';
import { ContactList } from './contacts/contact-list/contact-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactList], // Убрали RouterOutlet
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'contact-app';
}