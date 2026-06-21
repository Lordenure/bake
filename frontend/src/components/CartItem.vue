<script setup>
import { imageUrl } from '../api.js';

defineProps({
  item: { type: Object, required: true }
});

defineEmits(['remove']);
</script>

<template>
  <article class="cart-item">
    <img
      v-if="item.product.image"
      class="cart-image"
      :src="imageUrl(item.product.image)"
      :alt="item.product.name"
    >
    <div>
      <h2>{{ item.product.name }}</h2>
      <p>{{ item.product.price }} ₽ × {{ item.quantity }}</p>
    </div>
    <button @click="$emit('remove', item.product.id)">Удалить</button>
  </article>
</template>
