import { defineStore } from 'pinia'
import { api } from '@/services/main.service'
import type { Order } from '@/types/order'

interface OrdersState {
    orders: Order[]
    loading: boolean
    error: string | null
}

export const useOrdersStore = defineStore('orders', {
    state: (): OrdersState => ({
        orders: [],
        loading: false,
        error: null
    }),

    getters: {
        completedOrders: (state) => state.orders.filter(o => o.status === 'Выполнен'),
        newOrders: (state) => state.orders.filter(o => o.status === 'Новый')
    },

    actions: {
        async fetchOrders() {
            this.loading = true
            try {
                const { data } = await api.get<Order[]>('/events')
                this.orders = data
                this.error = null
            } catch {
                this.error = 'Не удалось загрузить заказы'
            } finally {
                this.loading = false
            }
        },

        async createOrder(order: Partial<Order>) {
            try {
                const { data } = await api.post<Order>('/events', order)
                this.orders.push(data)
            } catch {
                this.error = 'Ошибка при создании заказа'
            }
        },

        async deleteOrder(id: number | string) {
            try {
                await api.delete(`/events/${id}`)
                this.orders = this.orders.filter(o => o.id !== id)
            } catch {
                this.error = 'Ошибка при удалении заказа'
            }
        },

        async updateStatus(id: number, status: 'Новый' | 'Выполнен') {
            const order = this.orders.find(o => o.id === id)
            if (!order) return

            order.status = status

            try {
                await api.patch(`/events/${id}`, { status })
            } catch {
                order.status = 'Новый'
                this.error = 'Ошибка при обновлении статуса'
            }
        }

    }
})
