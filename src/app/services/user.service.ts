import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly API_URL = 'http://localhost:8080/api/users';

  private userSubject = new BehaviorSubject<any>(null);
  public user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    const cleanToken = token ? token.trim() : '';
    
    return new HttpHeaders({
      'Authorization': `Bearer ${cleanToken}`,
      'Content-Type': 'application/json'
    });
  }

  getUserById(id: number): Observable<any> {
    return this.http.get<any>(`${this.API_URL}/${id}`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  refreshStore(id: number): void {
    this.getUserById(id).subscribe({
      next: (user) => {
        this.userSubject.next(user); // On diffuse les nouvelles données
        console.log('Données utilisateur rafraîchies dans le store');
      },
      error: (err) => console.error('Echec du rafraîchissement', err)
    });
  }
  getProductById(id: string | number): Observable<any> {
  return this.http.get<any>(`${this.API_URL}/${id}`).pipe(
    catchError(this.handleError)
  )
}

  private handleError(error: any) {
    console.error('Erreur UserService:', error);
    let errorMessage = 'Une erreur est survenue.';
    if (error.status === 404) errorMessage = 'Utilisateur non trouvé.';
    if (error.status === 401 || error.status === 403) errorMessage = 'Accès refusé.';
    
    return throwError(() => new Error(errorMessage));
  }
}