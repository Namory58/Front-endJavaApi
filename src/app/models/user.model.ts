export interface Role {
    id?: number;
    name?: string;      // Souvent utilisé dans le frontend
    authority: string;  // Le champ technique Spring Security
}

export interface User {
    id: number;         // Changé de number à string
    username: string;
    email: string;
    enabled: boolean;
    roles: Role[];      // Tableau d'objets Role
}