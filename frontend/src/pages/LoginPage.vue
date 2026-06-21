<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_URL } from '../api.js';

const router = useRouter();
const login = ref('');
const password = ref('');
const error = ref('');

async function authorize() {
  error.value = '';

  try {
    const response = await fetch(`${API_URL}/api/users`);
    const users = await response.json();
    const user = users.find(
      (item) => item.login === login.value && item.password === password.value
    );

    if (!user) throw new Error('Неверный логин или пароль');

    localStorage.setItem('userId', user.id);
    router.push('/products');
  } catch (err) {
    error.value = err.message;
  }
}
</script>

<template>
  <h1>Авторизация</h1>
  <form class="form" @submit.prevent="authorize">
    <label class="field">Логин <input v-model="login" required></label>
    <label class="field">Пароль <input v-model="password" type="password" required></label>
    <button type="submit">Войти</button>
  </form>
  <p v-if="error" class="message error">{{ error }}</p>
  <p class="message">Нет аккаунта? <RouterLink to="/register">Зарегистрироваться</RouterLink></p>
</template>
