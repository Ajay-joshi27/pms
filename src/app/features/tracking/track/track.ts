import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-track',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './track.html',
  styleUrls: ['./track.css']
})
export class Track {

  trackingId = '';
  parcel: any = null;
  error = '';

  constructor(private http: HttpClient) {}

  trackParcel() {
    this.http.get(`http://localhost:8080/api/booking/${this.trackingId}`)
      .subscribe({
        next: (res) => {
          this.parcel = res;
          this.error = '';
        },
        error: () => {
          this.error = 'Parcel not found';
          this.parcel = null;
        }
      });
  }
}