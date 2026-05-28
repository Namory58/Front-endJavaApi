import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, firstValueFrom, timer, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators'; // Ajout de tap
import { ApiResponse } from '../models/ApiReponse';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = 'http://localhost:8080/api/products';

  private _produits$ = new BehaviorSubject<any[]>([]);
  public produits$ = this._produits$.asObservable();

  private _pagination$ = new BehaviorSubject<any>(null);
  private handleError(error: any) {
    let message = 'Erreur réseau ou serveur.';
    if (error.status === 401 || error.status === 403) {
      message = 'Session expirée ou accès non autorisé.';
    }
    return throwError(() => new Error(message));
  }
  public pagination$ = this._pagination$.asObservable();

  private cache = new Map<string, any>();

  constructor(private http: HttpClient) { }

  fetchProduits(name: string, category: string, page: number, size: number, useCache: boolean = true): void {
    const isSearch = name || category;
    const url = isSearch ? `${this.apiUrl}/search` : this.apiUrl;
    const cacheKey = `${url}-${name}-${category}-${page}-${size}`;
    if (useCache && this.cache.has(cacheKey)) {
      const data = this.cache.get(cacheKey);
      this._produits$.next(data.content || data);
      this._pagination$.next(data);
    }

    const params = new HttpParams()
      .set('name', name || '')
      .set('category', category || '')
      .set('page', page.toString())
      .set('size', size.toString());

    this.http.get<ApiResponse<any>>(url, { params }).subscribe(res => {
      if (res.success) {
        const currentDataStr = JSON.stringify(this._produits$.getValue());
        const newDataStr = JSON.stringify(res.data.content || res.data);

        if (currentDataStr !== newDataStr) {
          this.cache.set(cacheKey, res.data);
          this._produits$.next(res.data.content || res.data);
          this._pagination$.next(res.data);
        }
      }
    });
  }
  startPolling(intervalMs: number, getFilters: () => any): Observable<any> {
    return timer(0, intervalMs).pipe(
      tap(() => {
        const filters = getFilters();
        this.fetchProduits(filters.nom, filters.categorie, filters.page, 12, false);
      })
    );
  }
  getProductById(id: string | number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }


  getProduits(page: number = 0, size: number = 12): void {
    const key = `page-${page}-size-${size}`;
    if (this.cache.has(key)) {
      const cachedData = this.cache.get(key);
      this._produits$.next(cachedData.content);
      this._pagination$.next(cachedData);
    }

    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    this.http.get<ApiResponse<any>>(this.apiUrl, { params }).subscribe(res => {
      if (res.success) {
        this.cache.set(key, res.data);
        this._produits$.next(res.data.content);
        this._pagination$.next(res.data);
      }
    });
  }

  searchProduits(name: string = '', category: string = '', page: number = 0, size: number = 12): void {
    const cacheKey = `search-n-${name}-c-${category}-p-${page}-s-${size}`;
    if (this.cache.has(cacheKey)) {
      const data = this.cache.get(cacheKey);
      this._produits$.next(data.content || data);
      this._pagination$.next(data.content ? data : { last: true, pageNumber: page });
    }

    const params = new HttpParams()
      .set('name', name)
      .set('category', category)
      .set('page', page.toString())
      .set('size', size.toString());

    this.http.get<ApiResponse<any>>(`${this.apiUrl}/search`, { params }).subscribe({
      next: (response) => {
        if (response.success) {
          this.cache.set(cacheKey, response.data);
          const results = response.data.content || response.data;
          this._produits$.next(results);
          this._pagination$.next(response.data.content ? response.data : {
            last: true,
            pageNumber: page,
            totalPages: 1
          });
        }
      },
      error: (err) => {
        console.error('Erreur lors de la recherche paginée :', err);
      }
    });
  }
  refreshStore(): void {
    this.cache.clear();
    const currentPagination = this._pagination$.getValue();
    const page = currentPagination?.pageable?.pageNumber || 0;
    const size = currentPagination?.pageable?.pageSize || 12;
    this.getProduits(page, size);
  }

  async getProduitByIdForEdit(id: number) {
    const response = await firstValueFrom(
      this.http.get<ApiResponse<any>>(`${this.apiUrl}/${id}`)
    );
    return response.data;
  }
  clearProduits(): void {
    this.cache.clear();
    this._produits$.next([]);
    this._pagination$.next(null);
  }
}
