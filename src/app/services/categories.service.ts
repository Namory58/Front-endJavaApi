import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Categories } from '../models/produit.model';

export interface ApiResponse<T> {
    message: string;
    success: boolean;
    data: T;
}

@Injectable({
    providedIn: 'root'
})
export class CategoriesService {
    private readonly API_URL = 'http://localhost:8080/api/categories';

    private _categories$ = new BehaviorSubject<Categories[]>([]);
    public categories$ = this._categories$.asObservable();

    constructor(private http: HttpClient) { }

    loadCategories(): void {
        this.http.get<ApiResponse<Categories[]>>(this.API_URL).subscribe({
            next: (res) => { if (res.success) this._categories$.next(res.data); },
            error: (err) => console.error('Erreur lecture:', err)
        });
    }
    addCategory(category: Categories): Observable<ApiResponse<Categories>> {
        return this.http.post<ApiResponse<Categories>>(this.API_URL, category).pipe(
            tap(res => {
                if (res.success) {
                    const current = this._categories$.getValue();
                    this._categories$.next([...current, res.data]);
                }
            })
        );
    }

    /**
     * UPDATE : Modifie une catégorie existante
     */
    updateCategory(id: number, category: Categories): Observable<ApiResponse<Categories>> {
        return this.http.put<ApiResponse<Categories>>(`${this.API_URL}/${id}`, category).pipe(
            tap(res => {
                if (res.success) {
                    const current = this._categories$.getValue();
                    const index = current.findIndex(c => c.id === id);
                    if (index !== -1) {
                        current[index] = res.data;
                        this._categories$.next([...current]);
                    }
                }
            })
        );
    }
    deleteCategory(id: number): Observable<ApiResponse<void>> {
        return this.http.delete<ApiResponse<void>>(`${this.API_URL}/${id}`).pipe(
            tap(res => {
                if (res.success) {
                    const current = this._categories$.getValue();
                    this._categories$.next(current.filter(c => c.id !== id));
                }
            })
        );
    }
}