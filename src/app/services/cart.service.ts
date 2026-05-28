import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Produits } from '../models/produit.model';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems: Produits[] = [];

    // On initialise avec 0, mais on va mettre à jour dès le constructeur
    private cartCountSubject = new BehaviorSubject<number>(0);
    cartCount$ = this.cartCountSubject.asObservable();

    constructor() {
        this.loadCart();
    }

    public loadCart() {
        const savedCart = localStorage.getItem('cart_items');
        if (savedCart) {
            this.cartItems = JSON.parse(savedCart);
            this.updateCartCount(); // Met à jour le Subject au démarrage
        }
    }

    addToCart(product: Produits) {
        const existingItem = this.cartItems.find(i => i.id === product.id);
        if (existingItem) {
            return;
        } else {
            this.cartItems.push({ ...product, stockQuantity: 1 });
        }
        this.saveAndNotify();
    }

    getItems(): Produits[] {
        return [...this.cartItems]; // Retourne une copie pour protéger le tableau privé
    }

    private updateCartCount() {
        const total = this.cartItems.reduce((acc, item) => acc + item.stockQuantity, 0);
        this.cartCountSubject.next(total);
    }
    updateCart(newItems: Produits[]) {
    this.cartItems = newItems;
    this.saveAndNotify(); 
}

    private saveToLocalStorage() {
        localStorage.setItem('cart_items', JSON.stringify(this.cartItems));
    }

    // Centralise la sauvegarde et la notification
    private saveAndNotify() {
        this.saveToLocalStorage();
        this.updateCartCount();
    }

    clearCart() {
        this.cartItems = [];
        localStorage.removeItem('cart_items');
        this.cartCountSubject.next(0);
        return this.cartItems;
    }
}