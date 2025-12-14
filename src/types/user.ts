export type Role = 'ADMIN' | 'USER'

export interface User {
    user: string
    password: string
    name: string
    role: Role
}
