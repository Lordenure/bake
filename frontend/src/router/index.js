import { createRouter, createWebHistory } from 'vue-router';
import RegisterPage from '../pages/RegisterPage.vue';
import LoginPage from '../pages/LoginPage.vue';
import ProductsPage from '../pages/ProductsPage.vue';
import ProductPage from '../pages/ProductPage.vue';
import AddProductPage from '../pages/AddProductPage.vue';
import CartPage from '../pages/CartPage.vue';

const routes = [
  { path: '/', redirect: '/products' },
  { path: '/register', component: RegisterPage },
  { path: '/login', component: LoginPage },
  { path: '/products', component: ProductsPage },
  { path: '/products/add', component: AddProductPage },
  { path: '/products/:id', component: ProductPage },
  { path: '/cart', component: CartPage }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
