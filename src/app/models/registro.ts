export interface Registro {
    id?: number;
    nombre: string;
    email: string;
    password:string;
    rol:'ROLE_ADMIN' | 'ROLE_COMIC';
}