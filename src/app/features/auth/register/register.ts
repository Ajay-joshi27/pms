import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink], // ✅ IMPORTANT
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {

  registerForm: FormGroup;
  loading = false;
  message = '';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      customerName: [''],
      email: [''],
      mobile: [''],
      countryCode: ['+91'],
      address: [''],
      username: [''],
      password: [''],
      confirmPassword: [''],
      preference: ['EMAIL']
    });
  }

  onRegister() {
    console.log('Register clicked', this.registerForm.value);

    this.message = 'Registered successfully ✅';

    setTimeout(() => {
      this.router.navigate(['/']); // go to login
    }, 1000);
  }

  onReset() {
    this.registerForm.reset({
      countryCode: '+91',
      preference: 'EMAIL'
    });
    this.message = '';
  }
}