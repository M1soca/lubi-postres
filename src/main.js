import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css' // o el CSS que uses

createApp(App)
    .use(router)
    .mount('#app')
