import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UiService {

  loading = false;
  message = '';

  showLoader() {
    this.loading = true;
  }

  hideLoader() {
    this.loading = false;
  }

  showToast(msg: string) {
    this.message = msg;
    setTimeout(() => this.message = '', 3000);
  }
}