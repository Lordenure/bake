<template>
  <header class="header">
    <nav class="container nav">
      <RouterLink class="brand" to="/products">Учебный магазин</RouterLink>
      <div class="nav-links">
        <RouterLink to="/products">Товары</RouterLink>
        <RouterLink to="/cart">Корзина</RouterLink>
        <RouterLink to="/register">Регистрация</RouterLink>
        <RouterLink to="/login">Войти</RouterLink>
      </div>
    </nav>
  </header>

  <main class="container page">
    <RouterView />
  </main>
</template>
