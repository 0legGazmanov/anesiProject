import { createApp } from 'vue'
import { createPinia } from 'pinia'

import "@/assets/style/account.css";
import "@/assets/style/admin.css";
import "@/assets/style/atelier.css";
import "@/assets/style/auth.css";
import './assets/style/basket.css';
import "@/assets/style/components.css";
import "@/assets/style/home.css";
import "@/assets/style/main.css";
import "@/assets/style/products.css";
import "@/assets/style/media-1200.css";
import "@/assets/style/media-1024.css";
import "@/assets/style/media-768.css";
import "@/assets/style/media-480.css";

import App from './App.vue'
import router from './router'
import '@fortawesome/fontawesome-free/css/all.min.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
