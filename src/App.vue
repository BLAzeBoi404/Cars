<template>
  <div id="app">
    <Navbar :isUserLoggedIn="isUserLoggedIn" />
    <main class="content">
      <div v-if="isUserLoggedIn">
        <h2>Ласкаво просимо до вашого кабінету, {{ user.name }}!</h2>
        <router-link to="/profile">Перейти до профілю</router-link>
      </div>
      <div v-else>
      </div>
      <router-view /> 
    </main>
    <Footer /> 
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
const router = useRouter();
const user = JSON.parse(localStorage.getItem('user'));
const isUserLoggedIn = ref(!!user); 
</script>
<style scoped>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}
</style>
