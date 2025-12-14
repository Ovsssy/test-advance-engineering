<script setup lang="ts">
import {onMounted, onUnmounted, reactive, ref} from 'vue'
import type {Order} from '@/types/order' // предполагается, что у тебя есть тип Order
import Button from '@/shared/ui/Button.vue'

const props = defineProps<{
  defaultValues?: Partial<Order>
}>()

const emit = defineEmits<{
  (e: 'submit', order: Order): void
  (e: 'close'): void
}>()

const getTodayRuDate = () =>
    new Date().toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).replace(' г.', '')

const order = reactive<Order>({
  id: Math.floor(Math.random() * 1000000),
  name: props.defaultValues?.name || '',
  address: props.defaultValues?.address || '',
  comment: props.defaultValues?.comment || '',
  date: props.defaultValues?.date || getTodayRuDate(),
  status: props.defaultValues?.status || 'Новый'
})

const popupError = ref('')

const handleSubmit = () => {
  if (!order.name || !order.address) {
    popupError.value = 'Имя и адрес обязательны'
    return
  }

  popupError.value = ''
  emit('submit', {...order})
}

const popupRef = ref<HTMLElement | null>(null)

const handleOverlayClick = (e: MouseEvent) => {
  if (popupRef.value && e.target === popupRef.value) {
    emit('close')
  }
}

const handleEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleEsc)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleEsc)
})
</script>

<template>
  <div class="order-popup" ref="popupRef" @click="handleOverlayClick">
    <div class="order-popup_content">
      <h2 class="headline1">Создать заказ</h2>
      <form @submit.prevent="handleSubmit" class="order-popup_inputs">
        <label>Имя</label>
        <input v-model="order.name" type="text" required/>
        <label>Адрес</label>
        <input v-model="order.address" type="text" required/>
        <label>Комментарий</label>
        <input v-model="order.comment" type="text"/>

        <p v-if="popupError" class="order-popup_error text2">{{ popupError }}</p>
        <div class="order-popup_actions">
          <Button type="button" @click="$emit('close')">Отмена</Button>
          <Button type="submit">Добавить заказ</Button>
        </div>
      </form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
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