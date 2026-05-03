export interface Medicine {
    id: number
    name: string
    price: number
    stock: number
}

export interface PaginatedMedicines {
    data: Medicine[]
    total: number
    page: number
    limit: number
    totalPages: number
}

export type CreateMedicineDto = Omit<Medicine, 'id'>
