<template>
      <div class="min-h-screen"> 
        <Header />
        
        <main class="flex-grow"> 
          <router-view /> 
        </main>
        
        <Footer />
      </div>
</template>


<script setup>

      import Footer from './components/Footer.vue';
      import Header from './components/Header.vue';

</script>