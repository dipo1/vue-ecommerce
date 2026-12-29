import {createPinia} from 'pinia';
import {createApp} from 'vue';
import App from './App.vue';
import {createShopRouter} from './router';
import './style.css';

createApp(App).use(createPinia()).use(createShopRouter()).mount('#app');
