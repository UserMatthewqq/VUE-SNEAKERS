<script setup>
import axios from 'axios';
import { ref } from 'vue';

const formData = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
});

const isSubmitting = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const handleSubmit = async () => {
  if (formData.value.password !== formData.value.confirmPassword) {
    errorMessage.value = 'Пароли не совпадают';
    return;
  }

  errorMessage.value = '';
  successMessage.value = '';
  isSubmitting.value = true;

  try {
    const response = await axios.post(
      'https://cdfb2d7af63b2e87.mokky.dev/user ',
      formData.value
    );

    localStorage.setItem('user', JSON.stringify(response.data));
    successMessage.value = 'Регистрация успешна! Перенаправление...';

    setTimeout(() => {
      window.location.href = '/profile';
    }, 1000);

  } catch (err) {
    console.error('Ошибка регистрации:', err);
    errorMessage.value = 'Не удалось зарегистрироваться. Попробуйте позже.';
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div class="register-page">
    <h1 class="text-3xl font-bold mb-8">Регистрация</h1>

    <div v-if="errorMessage" class="mb-4 text-red-500">{{ errorMessage }}</div>
    <div v-if="successMessage" class="mb-4 text-green-500">{{ successMessage }}</div>

    <form @submit.prevent="handleSubmit">
      <div class="form-group mb-4">
        <label for="name" class="block mb-2">Имя</label>
        <input
          type="text"
          id="name"
          v-model="formData.name"
          required
          class="border rounded-md py-2 px-3 w-full"
        />
      </div>

      <div class="form-group mb-4">
        <label for="email" class="block mb-2">Email</label>
        <input
          type="email"
          id="email"
          v-model="formData.email"
          required
          class="border rounded-md py-2 px-3 w-full"
        />
      </div>

      <div class="form-group mb-4">
        <label for="password" class="block mb-2">Пароль</label>
        <input
          type="password"
          id="password"
          v-model="formData.password"
          required
          class="border rounded-md py-2 px-3 w-full"
        />
      </div>

      <div class="form-group mb-4">
        <label for="confirmPassword" class="block mb-2">Подтвердите пароль</label>
        <input
          type="password"
          id="confirmPassword"
          v-model="formData.confirmPassword"
          required
          class="border rounded-md py-2 px-3 w-full"
        />
      </div>

      <button
        type="submit"
        :disabled="isSubmitting"
        class="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-slate-400"
      >
        {{ isSubmitting ? 'Регистрация...' : 'Зарегистрироваться' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.register-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.form-group label {
  display: block;
  font-weight: bold;
}

.form-group input {
  width: 100%;
  padding: 8px;
}
</style>