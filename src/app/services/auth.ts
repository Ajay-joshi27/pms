import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// ✅ CORRECT IMPORT
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  // 🔐 LOGIN
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, {
      username,
      password
    });
  }

  // 🆕 REGISTER
  register(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

  // 💾 SAVE TOKEN
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  // 🔍 GET TOKEN
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // 👤 GET USERNAME FROM TOKEN
  getUsernameFromToken(): string | null {
    const token = this.getToken();

    if (!token) return null;

    try {
      const decoded: any = jwtDecode(token);
      return decoded.sub; // username
    } catch (e) {
      return null;
    }
  }

  // 🚪 LOGOUT
  logout() {
    localStorage.removeItem('token');
  }
}