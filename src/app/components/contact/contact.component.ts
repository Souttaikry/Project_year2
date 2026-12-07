import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  

  contactInfo = {
    address: '#123, Street 456, Phnom Penh, Cambodia',
    phone: '+855 17 123 4567',
    email: 'souttaikry099@gmail.com',
    hours: 'Monday - Sunday: 8:00 AM - 10:00 PM'
  }

  ngOnInit() {
    
  }
}