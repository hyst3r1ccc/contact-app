import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact';
import { ContactService } from '../contact-service';
import { ContactDetails } from '../contact-details/contact-details';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule, ContactDetails], // Импортируем модули для работы *ngFor и дочернего компонента
  templateUrl: './contact-list.html',
  styleUrl: './contact-list.css'
})
export class ContactList implements OnInit {
  contacts: Contact[] = [];
  selectedContact: Contact | null = null;

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts() {
    this.contactService.getContacts().subscribe(data => {
      this.contacts = data;
    });
  }

  selectContact(contact: Contact) {
    this.selectedContact = contact;
  }

  createNewContact() {
    this.selectedContact = {
      username: '',
      email: '',
      telephone: { mobile: '', home: '' }
    };
  }

  onContactCreated(newContact: Contact) {
    this.contacts.push(newContact);
    this.selectedContact = newContact;
  }

  onContactUpdated(updatedContact: Contact) {
    const index = this.contacts.findIndex(c => c._id === updatedContact._id);
    if (index !== -1) {
      this.contacts[index] = updatedContact;
    }
  }

  onContactDeleted(id: string) {
    this.contacts = this.contacts.filter(c => c._id !== id);
    this.selectedContact = null;
  }
}
