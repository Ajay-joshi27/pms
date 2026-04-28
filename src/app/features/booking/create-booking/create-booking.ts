import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-booking',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-booking.html',
  styleUrls: ['./create-booking.css']
})
export class CreateBooking {

  bookingForm: FormGroup;
  cost = 0;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.bookingForm = this.fb.group({
      senderName: ['', Validators.required],
      receiverName: ['', Validators.required],
      receiverAddress: ['', Validators.required],
      weight: ['', Validators.required],
      deliveryType: ['STANDARD', Validators.required]
    });
  }

  calculateCost() {
    const weight = this.bookingForm.value.weight;
    const type = this.bookingForm.value.deliveryType;

    let base = weight * 10;
    if (type === 'EXPRESS') base += 50;

    this.cost = base;
  }

  submitBooking() {
    if (this.bookingForm.valid) {
      const data = {
        ...this.bookingForm.value,
        cost: this.cost
      };

      this.http.post<any>('http://localhost:8080/api/booking', data)
        .subscribe({
          next: (res) => {
            const bookingId = res.id;

            // ✅ redirect to payment automatically
            this.router.navigate(['/payment'], {
              queryParams: { bookingId }
            });
          },
          error: () => alert('Booking failed')
        });
    }
  }
}