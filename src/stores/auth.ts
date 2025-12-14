import { defineStore } from 'pinia'
import { api } from '@/services/main.service'
import type { User } from '@/types/user'
import axios from "axios";

interface AuthState {
    user: User | null
}

export const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        user: null
    }),

    getters: {
        isAuth: (state) => !!state.user,
        role: (state) => state.user?.role
    },

    actions: {
        async login(userName: string, password: string): Promise<User | null> {
            try {
                // POST /login имитируем
                const response = await api.post('/login', { user: userName, password })
                // На json-server вернётся 404, поэтому дальше идёт catch
                return response.data.user || null
            } catch (error) {
                console.warn('POST /login не сработал, проверяем через GET /users')

                try {
                    // GET /users для поиска пользователя (на клиенте)
                    const response = await api.get<User[]>('/users')
                    const currentUser = response.data.find(
                        (user) => user.user === userName && user.password === password
                    )

                    if (!currentUser) throw new Error('Auth error')

                    // Сохраняем в Pinia и localStorage
                    this.user = currentUser
                    localStorage.setItem('user', JSON.stringify(this.user))

                    return currentUser
                } catch (err) {
                    console.error('Ошибка получения пользователей:', err)
                    return null
                }
            }
        },

        logout() {
            this.user = null
            localStorage.removeItem('user')
        },

        initFromStorage() {
            const userStr = localStorage.getItem('user')
            if (userStr) this.user = JSON.parse(userStr)
        }
    }
})
