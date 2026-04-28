import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  username = '';
  password = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // onLogin() {
  //   this.authService.login(this.username, this.password).subscribe({
  //     next: (res: any) => {

  //       // ✅ SAVE TOKEN
  //       this.authService.saveToken(res.token);

  //       // ✅ ROLE BASED NAVIGATION
  //       if (res.role === 'OFFICER') {
  //         this.router.navigate(['/officer-home']);
  //       } else {
  //         this.router.navigate(['/customer-home']);
  //       }
  //     },
  //     error: () => {
  //       this.errorMessage = 'Invalid credentials';
  //     }
  //   });
  // }
  onLogin() {
  if (this.username === 'admin' && this.password === '123') {
    localStorage.setItem('token', 'dummy-token');

    this.router.navigate(['/customer-home']);
  } else {
    this.errorMessage = 'Invalid credentials';
  }
}
}