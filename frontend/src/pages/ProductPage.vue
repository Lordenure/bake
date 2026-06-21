<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { API_URL, imageUrl } from '../api.js';

const route = useRoute();
const router = useRouter();
const product = ref(null);
const error = ref('');

async function getProduct() {
  try {
    const response = await fetch(`${API_URL}/api/products/${route.params.id}`);
    if (!response.ok) throw new Error();
    product.value = await response.json();
  } catch (err) {
    error.value = 'Товар не найден';
  }
}

async function addToCart() {
  const userId = localStorage.getItem('userId');
  if (!userId) return router.push('/login');

  await fetch(`${API_URL}/api/users/${userId}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId: product.value.id, quantity: 1 })
  });
  alert('Товар добавлен в корзину');
}

onMounted(getProduct);
</script>

<template>
  <p v-if="error" class="error">{{ error }}</p>
  <div v-else-if="product" class="product-page">
    <img v-if="product.image" :src="imageUrl(product.image)" :alt="product.name">
    <div>
      <h1>{{ product.name }}</h1>
      <p class="price">{{ product.price }} ₽</p>
      <p>{{ product.description }}</p>
      <button @click="addToCart">Добавить в корзину</button>
    </div>
  </div>
  <p v-else>Загрузка...</p>
</template>
