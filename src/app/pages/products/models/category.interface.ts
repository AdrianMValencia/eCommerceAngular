export interface Category {
    id: number;
    name: string;
    createDate: string;
    updateDate: string;
}

export interface CreateCategoryRequest {
    name: string;
}

export interface UpdateCategoryRequest {
    name: string;
}
