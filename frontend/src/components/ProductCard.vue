<script setup>
import { imageUrl } from '../api.js';

defineProps({
  product: { type: Object, required: true }
});

defineEmits(['add']);
</script>

<template>
  <article class="product-card">
    <img v-if="product.image" :src="imageUrl(product.image)" :alt="product.name">
    <div class="product-info">
      <h2>{{ product.name }}</h2>
      <p class="price">{{ product.price }} ₽</p>
      <p>{{ product.description }}</p>
      <RouterLink :to="`/products/${product.id}`">Подробнее</RouterLink>
      <button @click="$emit('add', product.id)">Добавить в корзину</button>
    </div>
  </article>
</template>
