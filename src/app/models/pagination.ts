export interface PageMetadata {
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number; // Numéro de la page actuelle
    first: boolean;
    numberOfElements: number;
    empty: boolean;
    pageable?: {
        pageNumber: number;
        pageSize: number;
    };
}