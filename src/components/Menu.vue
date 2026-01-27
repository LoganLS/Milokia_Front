<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, type RouteLocationRaw } from 'vue-router'

interface ItemMenu {
  label: string
  route: RouteLocationRaw
  icon: string
  isShownOutsideDrawer: boolean
  hasLabelShownOutsideDrawer?: boolean
}

const router = useRouter()

const SMALL_SCREEN_MAX_WIDTH = 960
const isOnMobile = ref<boolean>(false)
const drawer = ref<boolean>(false)
const itemsMenu = ref<Array<ItemMenu>>([
  {
    label: 'Jouer',
    route: { name: 'Game' },
    icon: 'mdi-controller',
    isShownOutsideDrawer: true,
    hasLabelShownOutsideDrawer: true,
  },
  {
    label: 'Chapitres',
    route: { name: 'Chapters' },
    icon: 'mdi-book-open-page-variant',
    isShownOutsideDrawer: false,
  },
  {
    label: 'Personnages',
    route: { name: 'Characters' },
    icon: 'mdi-account-group',
    isShownOutsideDrawer: false,
  },
  {
    label: 'Profil',
    route: { name: 'Profile' },
    icon: 'mdi-account',
    isShownOutsideDrawer: true,
    hasLabelShownOutsideDrawer: false,
  },
  {
    label: 'Déconnexion',
    route: { path: '/logout' },
    icon: 'mdi-exit-to-app',
    isShownOutsideDrawer: false,
  },
])

onMounted(() => {
  window.addEventListener('resize', onResize)
  onResize()
})

function onResize(): void {
  isOnMobile.value = window.innerWidth <= SMALL_SCREEN_MAX_WIDTH
}

function redirectToHome(): void {
  router.push({ name: 'Home' })
}
</script>

<template>
  <template v-if="isOnMobile">
    <VAppBar :elevation="24" prominent color="secondary" class="position-relative">
      <VAppBarNavIcon variant="text" @click.stop="drawer = !drawer" />

      <VSpacer />

      <template v-for="(item, index) in itemsMenu" :key="index">
        <VBtn v-if="item.isShownOutsideDrawer" :to="item.route">
          <VIcon :icon="item.icon" />
          <span v-if="item.hasLabelShownOutsideDrawer" class="ml-2 text-third">
            {{ item.label }}
          </span>
        </VBtn>
      </template>
    </VAppBar>
    <VNavigationDrawer v-model="drawer" color="secondary">
      <VList>
        <template v-for="(item, index) in itemsMenu" :key="index">
          <v-list-item
            v-if="!item.isShownOutsideDrawer"
            :prepend-icon="item.icon"
            :title="item.label"
            :value="item.label"
            :to="item.route"
          />
        </template>
      </VList>
    </VNavigationDrawer>
  </template>

  <VAppBar v-else :elevation="24" prominent color="secondary" class="position-relative">
    <div class="cursor-pointer" @click="redirectToHome">
      <VImg src="/src/assets/images/logo.png" class="ml-2 mt-5" width="130" />
    </div>

    <VSpacer />

    <VBtn v-for="(item, index) in itemsMenu" :key="index" :to="item.route" class="mx-1">
      <VIcon :icon="item.icon" />
      <span class="ml-2 text-third">{{ item.label }}</span>
    </VBtn>
  </VAppBar>
</template>
