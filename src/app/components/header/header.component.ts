import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
toggleMenu() {
throw new Error('Method not implemented.');
}

  cartItemCount = 0;
isMenuOpen: any;
isLoggedIn: any;


  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit() {
    const cartCount$ = (this.productService as any).cartCount$;
    if (cartCount$ && typeof cartCount$.subscribe === 'function') {
      cartCount$.subscribe((count: number) => {
        this.cartItemCount = count;
      });
    }
  }

  logout() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('role');
    // this.router.navigate(['/login']);
  }

  
}