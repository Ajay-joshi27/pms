  import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class Payment implements OnInit {

  bookingId = '';
  amount = 0;
  method = 'UPI';
  message = '';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.bookingId = params['bookingId'];

      if (this.bookingId) {
        this.fetchAmount();
      }
    });
  }

  fetchAmount() {
    this.http.get<any>(`http://localhost:8080/api/payment/${this.bookingId}`)
      .subscribe({
        next: (res) => this.amount = res.amount,
        error: () => alert('Failed to fetch amount')
      });
  }

  makePayment() {
    const data = {
      bookingId: this.bookingId,
      amount: this.amount,
      method: this.method
    };

    this.http.post('http://localhost:8080/api/payment', data)
      .subscribe({
        next: () => {
          this.message = 'Payment Successful ✅';

          // ✅ redirect to tracking after 2 sec
          setTimeout(() => {
            this.router.navigate(['/tracking']);
          }, 2000);
        },
        error: () => {
          this.message = 'Payment Failed ❌';
        }
      });
  }
}