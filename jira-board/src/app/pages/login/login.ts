// src/app/pages/login/login.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  email = '';
  password = '';

  // dummy creds
  private readonly validEmail = 'admin@test.com';
  private readonly validPassword = 'admin123';

  constructor(private router: Router) {}

  login() {
    if (this.email === this.validEmail && this.password === this.validPassword) {
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/board']);
    } else {
      alert('Invalid credentials — use admin@test.com / admin123');
    }
  }
}
