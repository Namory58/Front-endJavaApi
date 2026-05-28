export interface Categories {
    id?: number;
    name: string;
}

export interface Produits {
    id?: number;  
    name?  : string;       
    description: string;
    price: number;
    stockQuantity: number;
    lienImage: string;
    createdAt?: Date;     
    category?: Categories; 
}