<script setup lang="ts">
import Button from '@/shared/ui/Button.vue'
import {defineEmits, onMounted, onUnmounted, ref} from 'vue'

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'confirm'): void
}>()


const handleConfirm = () => {
  emit('confirm')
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
      <h2 class="order-popup_content-title text1">
        Вы уверены, что хотите удалить заказ?
      </h2>
      <div class="order-popup_actions">
        <Button type="button" @click="$emit('close')">Отмена</Button>
        <Button type="button" @click="handleConfirm">Удалить</Button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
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