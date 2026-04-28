import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class History implements OnInit {

  bookings: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadHistory();
  }

  loadHistory() {
    this.http.get<any[]>('http://localhost:8080/api/booking/history')
      .subscribe({
        next: (res) => this.bookings = res,
        error: () => alert('Failed to load history')
      });
  }
}