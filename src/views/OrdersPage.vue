<script setup lang="ts">
import {ref, computed, onMounted} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthStore} from '@/stores/auth'
import {useOrdersStore} from '@/stores/orders'
import Button from "@/shared/ui/Button.vue";
import {Order} from "@/types/order";
import CreateOrderPopup from '@/components/CreateOrderPopup.vue'
import DeleteOrderPopup from '@/components/DeleteOrderPopup.vue'

const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const router = useRouter()

const showCreatePopup = ref(false)

const showDeletePopup = ref(false)
const orderToDelete = ref<Order | null>(null)


const getTodayRuDate = () =>
    new Date().toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).replace(' г.', '')

// Новый заказ
const newOrderDefault: Partial<Order> = {
  name: authStore.user?.name || '',
  address: '',
  comment: '',
  status: 'Новый',
  date: getTodayRuDate()
}

// Проверка роли
const isAdmin = computed(() => authStore.user?.role === 'ADMIN')

// Сортировка
const sortKey = ref<'date' | 'address'>('date')
const sortAsc = ref(true)

const sortBy = (key: 'date' | 'address') => {
  if (sortKey.value === key) sortAsc.value = !sortAsc.value
  else {
    sortKey.value = key
    sortAsc.value = true
  }
}

const sortedOrders = computed(() => {
  return [...ordersStore.orders].sort((a, b) => {
    const aValue = a[sortKey.value]
    const bValue = b[sortKey.value]

    return sortAsc.value
        ? String(aValue).localeCompare(String(bValue), 'ru')
        : String(bValue).localeCompare(String(aValue), 'ru')
  })
})

// Загрузка заказов
const fetchOrders = async () => {
  await ordersStore.fetchOrders()
}

// Создание заказа
const addOrder = async (newOrder: Order) => {
  try {
    await ordersStore.createOrder(newOrder)  // создаём через store / сервер
    showCreatePopup.value = false
  } catch (error) {
    console.error('Ошибка при создании заказа:', error)
  }
}


// Удаление заказа
const deleteOrder = (order: Order) => {
  orderToDelete.value = order
  showDeletePopup.value = true
}

const confirmDelete = async () => {
  if (orderToDelete.value) {
    await ordersStore.deleteOrder(orderToDelete.value.id)
    orderToDelete.value = null
  }
  showDeletePopup.value = false
}

// Отмена удаления
const cancelDelete = () => {
  orderToDelete.value = null
  showDeletePopup.value = false
}

// Выход
const logout = () => {
  authStore.logout()
  router.push('/')
}

// Загружаем заказы при монтировании
onMounted(fetchOrders)
</script>

<template>
  <div class="orders-page">
    <div class="wrapper">
      <h1 class="orders-page_title">Все заказы</h1>

      <div class="orders-actions">
        <Button class="orders-actions_btn" @click="showCreatePopup = true">Создать заказ</Button>
        <Button class="orders-actions_btn" @click="fetchOrders">Обновить список</Button>
        <Button class="orders-actions_btn __exit" @click="logout">Выйти</Button>
      </div>

      <div class="orders-page-table-wrapper">
        <table class="orders-table">
          <tr>
            <th>Имя</th>
            <th class="orders-table_filter" @click="sortBy('address')">Адрес</th>
            <th class="orders-table_filter" @click="sortBy('date')">Дата заказа</th>
            <th>Статус</th>
            <th>Комментарий</th>
            <th v-if="isAdmin">Действия</th>
          </tr>
          <tr
              v-for="order in sortedOrders"
              :key="order.id"
              :class="{ completed: order.status === 'Выполнен' }"
          >
            <td>{{ order.name }}</td>
            <td>{{ order.address }}</td>
            <td>{{ order.date }}</td>
            <td>{{ order.status }}</td>
            <td>{{ order.comment || '-' }}</td>
            <td v-if="isAdmin">
              <div class="orders-table_buttons-wrapper">
                <Button v-if="order.status === 'Выполнен'"  variant="delete" @click="deleteOrder(order)">Удалить</Button>
              </div>
            </td>
          </tr>
        </table>
      </div>

      <CreateOrderPopup
          v-if="showCreatePopup"
          :defaultValues="newOrderDefault"
          @submit="addOrder"
          @close="showCreatePopup = false"
      />


      <DeleteOrderPopup
          v-if="showDeletePopup"
          @confirm="confirmDelete"
          @close="cancelDelete"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.orders-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.orders-page_title {
  margin-bottom: 4rem;
}

.orders-actions {
  display: flex;
  gap: 2rem;
  margin-bottom: 1.6rem;
}

.orders-actions_btn {
  padding: 1.2rem 1.6rem;
  border-radius: 1rem;

  &.__exit {
    margin-left: auto;
  }
}

.orders-page-table-wrapper {
  max-height: 50rem;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 0.4rem;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: var(--deep-blue);
    border-radius: 0.8rem;
  }
}

.orders-table {
  width: 100%;
}

.orders-table th, td {
  border: 1px solid var(--light-blue);
  padding: 0.8rem;
  text-align: left;
}

.orders-table tr {
  font-family: $secondaryFont;
}

.orders-table th {
  background: var(--deep-blue);
  color: var(--white);
  font-family: $primaryFont;
}

.orders-table_filter {
  cursor: pointer;
}

.orders-table_buttons-wrapper {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.orders-table tr.completed {
  color: var(--light-blue);
}

.order-popup {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
}

.order-popup_content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 2.4rem;
  width: 45rem;
  border-radius: 1rem;
  background: #fff;
}

.order-popup_content-title {
  text-align: center;
}

.order-popup_inputs {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.order-popup_actions {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 1.6rem;
}

.order-popup_error {
  margin-top: 1rem;
  color: var(--error);
}
</style>
