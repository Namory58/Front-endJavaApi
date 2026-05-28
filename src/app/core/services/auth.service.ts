import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { User } from '../../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api/auth';

  // 1. On crée le sujet qui diffuse l'état de connexion
  // On l'initialise avec la valeur actuelle du localStorage
  private authStatus = new BehaviorSubject<boolean>(this.isLoggedIn());

  // 2. On expose cet état sous forme d'Observable pour les composants (Layout, Banner, etc.)
  authStatus$ = this.authStatus.asObservable();

  constructor(private http: HttpClient, private router: Router) { }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        // Adaptation flexible selon ta structure (avec ou sans .data)
        const token = response?.token || response?.data?.token;
        const user = response?.user || response?.data?.user;

        if (token && user) {
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          this.authStatus.next(true);
        }
      })
    );
  }

  isLoggedIn(): boolean {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('token');
    }
    return false;
  }

  getUser(): User | null {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (!userData || userData === 'undefined') return null;
      try {
        return JSON.parse(userData);
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  register(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, userData);
  }

    logout() {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const isAdmin = user.roles[0].authority === 'ADMIN';

      console.log(isAdmin);

      // 2. Nettoyage complet
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      // 3. On coupe l'accès (le Subject repasse à false)
      this.authStatus.next(false);

      // 4. Redirection intelligente
      if (isAdmin) {
        // Si c'était un admin, on le renvoie vers le login admin ou l'accueil
        this.router.navigate(['/login']);
      } else {
        // Si c'était un user, on le renvoie vers la home publique
        this.router.navigate(['/home']);
      }
    }
  }