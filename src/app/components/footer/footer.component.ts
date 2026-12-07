import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  quickLinks = [
    { name: 'អំពីយើង', url: '/home#about' },
    { name: 'ផលិតផល', url: '/home#products' },
    { name: 'ទំនាក់ទំនង', url: '/contact' },
    { name: 'សំណូមសំនួរច្រើន', url: '/faq' }
  ];

  categories = [
    { name: 'ម៉ាសបិទមុខ', url: '#' },
    { name: 'សាប៊ូកក់ពណ៍សក់', url: '#' },
    { name: 'ប្រែងលាបដៃ', url: '#' },
    { name: 'ឈុតថែរក្សាសក់', url: '#' }
  ];
}