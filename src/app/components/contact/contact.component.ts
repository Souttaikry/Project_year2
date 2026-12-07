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
    address: 'SETEC Institute, Phnom Penh, Cambodia',
    locationUrl: 'https://www.google.com/maps/search/?api=1&query=SETEC+Institute+Phnom+Penh',
    telegram: '@SOUT_TAIKRY',
    telegramUrl: 'https://t.me/SOUT_TAIKRY',
    email: 'souttaikry099@gmail.com',
    hours: 'Monday - Sunday: 8:00 AM - 10:00 PM'
  }

  ngOnInit() {
    
  }
}