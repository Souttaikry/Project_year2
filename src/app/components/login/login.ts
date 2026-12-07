import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerActivityService } from '../../services/customer-activity.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  role = 'customer';
  username = '';
  password = '';

  constructor(
    private router: Router,
    private customerActivityService: CustomerActivityService
  ) {}

  login() {
    const username = this.username.trim();

    // Admin Login
    if (this.role === 'admin') {

      if (username === 'admin' && this.password === 'admin123') {

        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('role', 'admin');
        localStorage.setItem('username', username);

        alert('Admin Login Successful!');
        this.router.navigate(['/admin']);

      } else {
        alert('Invalid Admin Username or Password!');
      }

      return;
    }

    // Customer Login
    if (this.role === 'customer') {

      if (username !== '' && this.password !== '') {

        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('role', 'customer');
        localStorage.setItem('username', username);
        this.customerActivityService.recordCustomerLogin(username);

        alert('Customer Login Successful!');
        this.router.navigate(['/product']);

      } else {
        alert('Invalid Customer Username or Password!');
      }

    }

  }

}