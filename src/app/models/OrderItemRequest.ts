export interface OrderItemRequest {
    // Correspond à l'objet "produit" dans ton entité Java
    produit: {
        id: number;
    };

    // Champs additionnels présents dans ton entité
    quantity: number;
    productName?: string;
    productImage?: string;
    price?: number;
}