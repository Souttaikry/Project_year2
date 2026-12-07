import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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

  constructor(private router: Router) {}

  login() {

    // Admin Login
    if (this.role === 'admin') {

      if (this.username === 'admin' && this.password === 'admin123') {

        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('role', 'admin');

        alert('Admin Login Successful!');
        this.router.navigate(['/admin']);

      } else {
        alert('Invalid Admin Username or Password!');
      }

      return;
    }

    // Customer Login
    if (this.role === 'customer') {

      if (this.username !== '' && this.password !== '') {

        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('role', 'customer');

        alert('Customer Login Successful!');
        this.router.navigate(['/products']);
        // ngModel.clearCache();

      } else {
        alert('Invalid Customer Username or Password!');
      }

    }

  }

}