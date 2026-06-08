<template>
    
    <div class="flex items-center justify-center mt-[70px] mb-[80px]">
      <div class="bg-white w-[600px] border rounded p-10 text-center">
        <div class="flex justify-center mb-6">
          <div class="flex items-center justify-center">
            <img class="w-[60px] h-[60px]" src="../image/endd.svg" alt="">
          </div>
        </div>

        <h1 class="text-[36px] font-semibold mb-4 leading-snug text-[#111111] ">Muvaffaqiyatli<br />rasmiylashtirildi</h1>
        <p class="text-[12px] text-[#111111B2] text-sm mb-6 font-normal">Xaridingiz uchun tashakkur! Buyurtmangiz qayta ishlanmoqda <br> va tez orada yetkazib beriladi</p>
        <button @click="goHome" class="bg-[#FF0000] w-[120px] h-[40px] text-[#FFFFFF] px-8 py-2 rounded hover:bg-red-600 text-[16px ]">Asosiy</button>
      </div>
    </div>

</template>
  
<script setup>
  import { useRouter } from 'vue-router'
  
  const router = useRouter()
  
  const goHome = () => {
    router.push('/')
  } 
</script>