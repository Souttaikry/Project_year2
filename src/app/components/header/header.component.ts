import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  cartItemCount = 0;
  isMenuOpen = false;
  isLoggedIn = localStorage.getItem('loggedIn') === 'true';
  isAdmin = localStorage.getItem('role') === 'admin';
  username = localStorage.getItem('username') ?? '';

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.productService.cart$.subscribe(items => {
      this.cartItemCount = items.reduce((count, item) => count + item.quantity, 0);
    });
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.syncUser();
        this.isMenuOpen = false;
      });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout(): void {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    this.syncUser();
    this.router.navigate(['/home']);
  }

  private syncUser(): void {
    this.isLoggedIn = localStorage.getItem('loggedIn') === 'true';
    this.isAdmin = localStorage.getItem('role') === 'admin';
    this.username = localStorage.getItem('username') ?? '';
  }

}