export interface Product {
    id: number;
    name: string;
    code: string;
    description: string | null;
    urlImagen: string | null;
    price: number;
    createdDate: string;
    updatedDate: string;
    userId: number;
    categoryId: number;
}

export interface CreateProductRequest {
    name: string;
    code: string;
    description?: string;
    urlImage?: string;
    price: number;
    userId: number;
    categoryId: number;
}

export interface UpdateProductRequest {
    name: string;
    code: string;
    description?: string;
    urlImage?: string;
    price: number;
    userId: number;
    categoryId: number;
}
