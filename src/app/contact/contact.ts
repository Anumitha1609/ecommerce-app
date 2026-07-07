import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  form = {
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  };

  subjects = [
    'General Inquiry',
    'Table Reservation',
    'Catering Request',
    'Feedback',
    'Other'
  ];

  submitted = false;

  sendMessage() {
    if (this.form.name && this.form.email && this.form.message) {
      this.submitted = true;
      setTimeout(() => {
        this.submitted = false;
        this.form = { name: '', email: '', phone: '', subject: 'General Inquiry', message: '' };
      }, 3000);
    }
  }

  info = [
    { icon: '📍', label: 'ADDRESS', value: '18 Spice Lane, Brooklyn,\nNew York, NY 11201' },
    { icon: '📞', label: 'PHONE', value: '+1 (888) 456-7890' },
    { icon: '✉️', label: 'EMAIL', value: 'hello@flavore.com' },
    { icon: '🕐', label: 'OPEN HOURS', value: 'Tue – Sun: 10 AM – 11 PM' }
  ];
}