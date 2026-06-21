<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { API_URL } from '../api.js';
import CartItem from '../components/CartItem.vue';

const router = useRouter();
const cart = ref([]);
const userId = localStorage.getItem('userId');
const total = computed(() =>
  cart.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
);

async function getCart() {
  if (!userId) return router.push('/login');
  const response = await fetch(`${API_URL}/api/users/${userId}`);
  const user = await response.json();
  cart.value = user.cart;
}

async function removeProduct(productId) {
  const response = await fetch(`${API_URL}/api/users/${userId}/cart`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId })
  });
  const user = await response.json();
  cart.value = user.cart;
}

async function clearCart() {
  await fetch(`${API_URL}/api/users/${userId}/cart/clear`, { method: 'DELETE' });
  cart.value = [];
}

async function buyAll() {
  alert(`Покупка оформлена на сумму ${total.value} ₽`);
  await clearCart();
}

onMounted(getCart);
</script>

<template>
  <h1>Корзина</h1>
  <p v-if="cart.length === 0">Корзина пуста</p>

  <div v-else class="cart-list">
    <CartItem
      v-for="item in cart"
      :key="item.product.id"
      :item="item"
      @remove="removeProduct"
    />

    <h2>Итого: {{ total }} ₽</h2>
    <div class="cart-actions">
      <button @click="buyAll">Купить всё</button>
      <button @click="clearCart">Удалить всё</button>
    </div>
  </div>
</template>
