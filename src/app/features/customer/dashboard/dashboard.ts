import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {

  username: string | null = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.username = this.authService.getUsernameFromToken();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}