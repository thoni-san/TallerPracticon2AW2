export interface Registro {
    id?: string;
    name: string;
    email: string;
    phone: string;
    password:string;
    rol:'ADMIN' | 'EMPLEADO';
}