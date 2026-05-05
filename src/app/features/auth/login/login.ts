import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../../services/auth'; // kept for future use

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  username = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(
    private authService: AuthService, // not used now (future JWT)
    private router: Router
  ) {}

  // 🔐 FUTURE REAL LOGIN (JWT)
  /*
  onLogin() {
    this.authService.login(this.username, this.password).subscribe({
      next: (res: any) => {
        this.authService.saveToken(res.token);

        if (res.role === 'OFFICER') {
          this.router.navigate(['/officer-home']);
        } else {
          this.router.navigate(['/customer-home']);
        }
      },
      error: () => {
        this.errorMessage = 'Invalid credentials';
      }
    });
  }
  */

  // ✅ CURRENT DUMMY LOGIN (IMPROVED)
  onLogin(): void {

    // 🔴 Validation
    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter username and password';
      return;
    }

    this.errorMessage = '';
    this.loading = true;

    // ⏳ simulate API delay
    setTimeout(() => {

      this.loading = false;

      if (this.username === 'admin' && this.password === '123') {

        // 🔒 TEMP TOKEN (NO JWT)
        localStorage.setItem('token', 'dummy-token');

        // 👉 redirect
        this.router.navigate(['/customer-home']);

      } else {
        this.errorMessage = 'Invalid credentials ❌';
      }

    }, 500);
  }
}