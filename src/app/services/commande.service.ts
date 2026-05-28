import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/ApiReponse';
import { OrderItemRequest } from '../models/OrderItemRequest';

@Injectable({
    providedIn: 'root'
})
export class CommandeService {

    private apiUrl = 'http://localhost:8080/api/orders';

    constructor(private http: HttpClient) { }

    private getHeaders(): HttpHeaders {
        const token = localStorage.getItem('token');

        return new HttpHeaders({
            'Authorization': `Bearer ${token?.trim() || ''}`,
            'Content-Type': 'application/json'
        });
    }

    createOrder(userId: number, items: OrderItemRequest[]): Observable<ApiResponse<any>> {
        return this.http.post<ApiResponse<any>>(
            `${this.apiUrl}/user/${userId}`,
            items,
            { headers: this.getHeaders() }
        );
    }

    getUserOrders(userId: number): Observable<ApiResponse<any[]>> {
        return this.http.get<ApiResponse<any[]>>(
            `${this.apiUrl}/my-orders/${userId}`,
            { headers: this.getHeaders() }
        );
    }
}