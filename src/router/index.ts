import { createRouter, createWebHistory, type RouteLocation } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/auth/LoginView.vue'
import RegisterView from '../views/auth/RegisterView.vue'
import ForgotPasswordView from '../views/auth/ForgotPasswordView.vue'
import ResetPasswordWithTokenView from '../views/auth/ResetPasswordWithTokenView.vue'
import SendBackEmailConfirmationAccountView from '../views/auth/SendBackEmailConfirmationAccountView.vue'
import ProfileView from '../views/ProfileView.vue'
import ChaptersView from '../views/ChaptersView.vue'
import CharactersView from '../views/CharactersView.vue'
import GameView from '../views/GameView.vue'
import { useMessageApiStore } from '@/stores/messageApi'
import { usePlayerStore } from '@/stores/player'
import { useLoadingStore } from '@/stores/loading'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/connexion',
      name: 'Login',
      component: LoginView,
    },
    {
      path: '/inscription',
      name: 'Register',
      component: RegisterView,
    },
    {
      path: '/mot-de-passe-perdu',
      name: 'ForgotPassword',
      component: ForgotPasswordView,
    },
    {
      path: '/reset-mot-de-passe/:token',
      name: 'ResetPasswordWithToken',
      component: ResetPasswordWithTokenView,
    },
    {
      path: '/renvoyer-email-confirmation',
      name: 'SendBackEmailConfirmationAccount',
      component: SendBackEmailConfirmationAccountView,
    },
    {
      path: '/profil',
      name: 'Profile',
      component: ProfileView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/jeu',
      name: 'Game',
      component: GameView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/personnages',
      name: 'Characters',
      component: CharactersView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/chapitres',
      name: 'Chapters',
      component: ChaptersView,
      meta: {
        requiresAuth: true,
      },
    },
  ],
})

function isIdentified(to: RouteLocation): boolean {
  if (!to.meta.requiresAuth) {
    return true
  }

  return usePlayerStore().playerIsConnected
}

router.beforeEach(async (to, from, next) => {
  const playerStore = usePlayerStore()
  const messageApiStore = useMessageApiStore()
  const loadingStore = useLoadingStore()
  loadingStore.setAppIsLoading(false)

  if (from.path === '/connexion') {
    messageApiStore.$reset()
  }

  if (to.path === '/logout') {
    try {
      playerStore.$reset()
      messageApiStore.$reset()
      return next({ name: 'Login' })
    } catch {
      return next({ name: from.name ? from.name : 'Home' })
    }
    }

  if (to.name === undefined) {
    return next({ name: 'Home' })
  }

  if (!isIdentified(to)) {
    return next({ name: 'Login' })
  }

  return next()
})

export default router
