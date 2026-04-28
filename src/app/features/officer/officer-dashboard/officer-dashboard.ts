import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-officer-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './officer-dashboard.html',
  styleUrls: ['./officer-dashboard.css']
})
export class OfficerDashboard implements OnInit {

  bookings: any[] = [];
  selectedStatus: any = {};

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.http.get<any[]>('http://localhost:8080/api/booking/all')
      .subscribe(res => this.bookings = res);
  }

  updateStatus(id: number) {
    const status = this.selectedStatus[id];

    this.http.put(`http://localhost:8080/api/booking/${id}`, { status })
      .subscribe(() => {
        alert('Status updated');
        this.loadBookings();
      });
  }
}