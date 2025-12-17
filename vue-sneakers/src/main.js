import './assets/main.css'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'

// Импортируем страницы
import Home from './pages/Home.vue'
import Favourites from './pages/Favourites.vue'
import Profile from './pages/Profile.vue'     // Новая страница
import Register from './pages/Register.vue'  // Новая страница

const app = createApp(App)

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/favourites', name: 'Favourites', component: Favourites },
  { path: '/profile', name: 'Profile', component: Profile },     // Добавлено
  { path: '/register', name: 'Register', component: Register },  // Добавлено
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

app.use(router)
app.use(autoAnimatePlugin)

app.mount('#app')