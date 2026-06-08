<template>

  <div class="flex flex-col items-center justify-center h-[70vh] text-center">
    <div class="absolute top-6 left-6 text-sm text-gray-500 mt-[240px] ms-[100px]">
      <span class="text-[16px] font-normal text-[#111111] cursor-pointer"  @click="goHome">Bosh sahifa</span>
      <span class="mx-2">></span>
      <span class="text-[#FF0000] font-medium text-[16px]">Qidiruv natijalari</span>
      <h1 class="bg-red-500 w-[120px] h-[1px] ms-[108px]"></h1>
    </div>

    <div>
      <img src="../image/background.svg" class="w-[160px] h-[151px]" />
      <img src="../image/Search.svg" class="w-[102px] h-[138px] mt-[-130px] ms-[35px]" />
      <span class="absolute top-2 right-2 w-2 h-2 bg-red-400 rounded-full"></span>
      <span class="absolute bottom-4 left-6 w-1.5 h-1.5 bg-red-300 rounded-full"></span>
    </div>

    <h1 class="text-[22px] font-semibold text-gray-700 mb-2 mt-[30px]">Natija topilmadi</h1>
    <p class="text-gray-400 text-[14px] mb-6">Siz qidirgan mahsulot topilmadi</p>

    <button @click="goHome" class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded">Xaridlarni boshlash</button>
  </div>

</template>

<script setup>
    import { useRouter } from 'vue-router'

    const router = useRouter()

    const goHome = () => {
      window.dispatchEvent(new CustomEvent('clearSearch'))

      router.push('/')
    }
</script>