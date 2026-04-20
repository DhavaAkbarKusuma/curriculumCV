import { createRouter, createWebHistory } from 'vue-router'
import Mission from '../views/Mission.vue'
import Landing from '../views/Landing.vue'
import CV from '../views/CV.vue'

const routes = [
  { path: '/',        component: Mission },
  { path: '/landing', component: Landing },
  { path: '/cv',      component: CV }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router