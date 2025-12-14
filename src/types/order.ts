export interface Order {
    id: number | string
    name: string
    address: string
    date: string
    status: 'Новый' | 'Выполнен'
    comment?: string
}
