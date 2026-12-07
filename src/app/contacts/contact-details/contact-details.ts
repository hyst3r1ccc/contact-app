import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact';
import { ContactService } from '../contact-service';

@Component({
  selector: 'app-contact-details',
  standalone: true,
  imports: [FormsModule, CommonModule], // Импортируем модули для работы ngModel и *ngIf
  templateUrl: './contact-details.html',
  styleUrl: './contact-details.css'
})
export class ContactDetails {
  @Input() contact: Contact | null = null;
  @Output() contactCreated = new EventEmitter<Contact>();
  @Output() contactUpdated = new EventEmitter<Contact>();
  @Output() contactDeleted = new EventEmitter<string>();

  constructor(private contactService: ContactService) {}

  createContact() {
    if (this.contact) {
      this.contactService.createContact(this.contact).subscribe(newContact => {
        this.contactCreated.emit(newContact);
      });
    }
  }

  updateContact() {
    if (this.contact) {
      this.contactService.updateContact(this.contact).subscribe(updatedContact => {
        this.contactUpdated.emit(updatedContact);
      });
    }
  }

  deleteContact() {
    if (this.contact && this.contact._id) {
      this.contactService.deleteContact(this.contact._id).subscribe(() => {
        this.contactDeleted.emit(this.contact!._id!);
      });
    }
  }
}
