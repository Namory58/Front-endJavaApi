import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators'; // Ne pas oublier tap
import { ProduitService } from './produit.service'; // Importez votre service de produits
import { UserService } from './user.service';
import { Token } from '@angular/compiler';
import { Produits } from '../models/produit.model';

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    private readonly API_URL = 'http://localhost:8080/api/admin';
    private handleError(error: any) {
        let message = 'Erreur réseau ou serveur.';
        if (error.status === 401 || error.status === 403) {
            message = 'Session expirée ou accès non autorisé.';
        }
        return throwError(() => new Error(message));
    }

    constructor(
        private http: HttpClient,
        private produitService: ProduitService, // On injecte le service qui gère l'affichage
    ) { }

    //Private pour 
    private getHeaders(): HttpHeaders {
        const token = localStorage.getItem('token');
        const cleanToken = token ? token.trim() : '';
        return new HttpHeaders({
            'Authorization': `Bearer ${cleanToken}`,
            'Content-Type': 'application/json'
        });
    }

    createProduit(produit: any): Observable<any> {
        return this.http.post(`${this.API_URL}/produit/create`, produit, { headers: this.getHeaders() })
            .pipe(
                tap(() => {
                    this.produitService.refreshStore();
                }),
                catchError(this.handleError)
            );
    }

    deleteProduit(id: number): Observable<any> {
        return this.http.delete(`${this.API_URL}/produit/delete/${id}`, { headers: this.getHeaders() })
            .pipe(
                tap(() => this.produitService.refreshStore()), // Rafraîchit aussi après suppression
                catchError(this.handleError)
            );
    }

    deleteUser(id: number): Observable<any> {
        // On passe explicitement le token à getHeaders si vous l'avez modifié
        return this.http.delete(`${this.API_URL}/user/delete/${id}`, { headers: this.getHeaders() })
            .pipe(
                tap(() => {
                    this.refreshStore();
                }),
                catchError(this.handleError)
            );
    }

    updateProduit(id: number, data: Produits): Observable<any> {
        return this.http.patch(`${this.API_URL}/produit/update/${id}`, data, { headers: this.getHeaders() })
            .pipe(
                tap(() => this.produitService.refreshStore()), // Rafraîchit après modification
                catchError(this.handleError)
            );
    }


    getUsers(): Observable<any[]> {
        return this.http.get<any[]>(`${this.API_URL}/users`, { headers: this.getHeaders() })
            .pipe(catchError(this.handleError));
    }

    getRole(): Observable<any[]> {
        return this.http.get<any[]>(`${this.API_URL}/all/role`, { headers: this.getHeaders() })
            .pipe(catchError(this.handleError));
    }

    importProduits(produits: Produits[]): Observable<any> {
        return this.http.post(`${this.API_URL}/produits/import`, produits, { headers: this.getHeaders() })
            .pipe(
                tap(() => {
                    console.log("Importation réussie, déclenchement du rafraîchissement...");
                    this.produitService.refreshStore();
                }),
                catchError(this.handleError)
            );
    }

    updateUser(id: number, userData: any): Observable<any> {
        return this.http.put(`${this.API_URL}/user/${id}`, userData, { headers: this.getHeaders() })
            .pipe(
                tap(() => this.refreshStore()),
                catchError(this.handleError)
            );
    }
    getAllOrders(): Observable<any> {
        return this.http.get<any>(`${this.API_URL}/all-orders`, { headers: this.getHeaders() })
            .pipe(
                catchError(this.handleError)
            );
    }
    refreshStore(): void {
        this.getUsers().subscribe();
    }
}
