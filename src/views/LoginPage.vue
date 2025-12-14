<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Button from '@/shared/ui/Button.vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const login = ref<string>('')
const password = ref<string>('')

const error = ref<string>('')

const onSubmit = async () => {
  error.value = ''

  if (!login.value || !password.value) {
    error.value = 'Заполните все поля'
    return
  }

  if (password.value.length < 8) {
    error.value = 'Пароль должен быть не менее 8 символов'
    return
  }

  try {
    await authStore.login(login.value, password.value)
    router.push('/orders')
  } catch (e) {
    error.value = 'Неверный логин или пароль'
  }
}
</script>

<template>
  <div class="login">
    <div class="wrapper">
      <form class="login_form" @submit.prevent="onSubmit">
        <h1 class="login_form-title headline1">Авторизация</h1>

        <div class="login_form-field text1">
          <label>Логин</label>
          <input v-model="login" type="text" />
        </div>

        <div class="login_form-field text1">
          <label>Пароль</label>
          <input v-model="password" type="password" />
        </div>

        <p v-if="error" class="login_form-error text2">{{ error }}</p>

        <Button class="login_form-btn">Войти</Button>
      </form>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.login_form {
  width: 40rem;
  margin: 0 auto;
  padding: 4rem;
  border: 1px solid var(--light-blue);
  border-radius: 1.6rem;

  @include r($md) {
    width: 100%;
  }
}

.login_form-title {
  margin-bottom: 2rem;
}

.login_form-field {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.6rem;
}

.login_form-btn {
  width: 100%;
}

.login_form-error {
  margin-bottom: 1.2rem;
  color: var(--error);
}
</style>
