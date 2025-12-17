<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const user = ref(null);

const fetchUserData = async () => {
  const storedUser = localStorage.getItem('user');
  if (!storedUser) return;

  try {
    const userData = JSON.parse(storedUser);
    const res = await axios.get(`https://cdfb2d7af63b2e87.mokky.dev/user/ ${userData.id}`);
    user.value = res.data;
  } catch (err) {
    console.error('Ошибка загрузки профиля:', err);
    // Резервное чтение из localStorage
    user.value = JSON.parse(localStorage.getItem('user'));
  }
};

const logout = () => {
  localStorage.removeItem('user');
  alert('Вы вышли из аккаунта');
  window.location.href = '/profile'; // Остаемся на странице профиля
};

onMounted(() => {
  fetchUserData();
});
</script>

<template>
  <div class="profile-page">
    <h1 class="text-3xl font-bold mb-8">Профиль</h1>

    <div v-if="user" class="user-info mb-8">
      <p><strong>Имя:</strong> {{ user.name }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
    </div>

    <div v-else class="mb-8 text-gray-500">
      <p>Вы не зарегистрированы.</p>
      <router-link to="/register" class="text-blue-500 underline mt-2 inline-block">
        Перейти к регистрации
      </router-link>
    </div>

    <button
      v-if="user"
      @click="logout"
      class="bg-red-500 text-white px-4 py-2 rounded"
    >
      Выйти из аккаунта
    </button>
  </div>
</template>

<style scoped>
.profile-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.user-info p {
  margin-bottom: 10px;
}
</style>