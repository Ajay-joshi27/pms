import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiService } from '../../services/ui.service';
// console.log('Loader:',);
@Component({
  selector: 'app-loader',
  standalone: true, // ✅ VERY IMPORTANT
  imports: [CommonModule], // ✅ required for *ngIf
  template: `
    <!-- <div class="overlay" *ngIf="ui.loading"> -->
      <!-- <div class="spinner"></div>   -->
    <!-- </div> -->
  `,
})

export class  Loader {
  constructor(public ui: UiService) {}
}
