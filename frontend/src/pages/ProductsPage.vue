<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_URL } from '../api.js';
import ProductCard from '../components/ProductCard.vue';

const router = useRouter();
const products = ref([]);
const error = ref('');

async function getProducts() {
  try {
    const response = await fetch(`${API_URL}/api/products`);
    products.value = await response.json();
  } catch (err) {
    error.value = 'Не удалось получить товары';
  }
}

async function addToCart(productId) {
  const userId = localStorage.getItem('userId');
  if (!userId) return router.push('/login');

  await fetch(`${API_URL}/api/users/${userId}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity: 1 })
  });

  alert('Товар добавлен в корзину');
}

onMounted(getProducts);
</script>

<template>
  <h1>Все товары</h1>
  <p v-if="error" class="error">{{ error }}</p>
  <p v-else-if="products.length === 0">Товаров пока нет</p>

  <div class="products">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @add="addToCart"
    />
  </div>
</template>
