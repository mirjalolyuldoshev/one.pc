<template>
  <header class="w-full bg-white">
    <div class="w-full bg-[#F5F5F5]">
      <div class="max-w-[1590px] ms-[110px] px-6 h-[40px] flex justify-between items-center text-[12px] text-[#111111B2]">
        <h1 class="font-normal ">{{ t.welcome }}</h1>
        <div class="flex items-center gap-6">
          <div class="flex items-center gap-2">
            <img class="w-[14px] h-[14px]" src="https://previews.123rf.com/images/photoart23d/photoart23d1902/photoart23d190201340/117662104-phone-symbol-icon-red-simple-outline-isolated-vector-illustration.jpg" />
            <span >+998 33 174 11 11</span>
          </div>

          <div class="flex items-center gap-2 cursor-pointer hover:text-black">
            <img class="w-[14px] h-[14px]" src="../image/map.png" />
            <span>{{ t.address }}</span>
          </div>
          
          <div class="flex items-center gap-2 cursor-pointer hover:text-black">
            <img class="w-[14px] h-[14px]" src="../image/xxx.png" />
            <span>{{ t.contact }}</span>
          </div>

          <div class="flex items-center gap-2 cursor-pointer hover:text-black">
            <img class="w-[14px] h-[14px]" src="../image/circle.svg" />
            <span>{{ t.about }}</span>
          </div>

          <div class="flex items-center gap-2 cursor-pointer hover:text-black">
            <img class="w-[14px] h-[14px]" src="../image/sun.png" />
            <span>{{ t.theme }}</span>
          </div>

          <div class="relative ml-2">
            <div @click="toggleLang" class="flex items-center gap-2 cursor-pointer bg-white px-2 py-1 rounded shadow-sm">
              <img src="../image/world.png" class="w-[14px]" />
              <span class="font-medium">{{ currentLang }}</span>
            </div>

            <div v-if="isLangOpen" class="absolute top-[30px] right-0 w-[100px] bg-white shadow-lg rounded-md z-50 overflow-hidden">
              <div @click="changeLang('UZ')" class="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer">
                <img src="https://flagcdn.com/w40/uz.png" class="w-[16px]" /> UZ
              </div>
              <div @click="changeLang('RU')" class="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer">
                <img src="https://flagcdn.com/w40/ru.png" class="w-[16px]" /> RU
              </div>
              <div @click="changeLang('EN')" class="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer">
                <img src="https://flagcdn.com/w40/us.png" class="w-[16px]" /> EN
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="ms-[120px] py-4 flex items-center mt-[20px]">
      <div class="cursor-pointer" @click="goHome">
        <img class="w-[191px] h-[54px] " src="../image/Logo.png" alt="Logo" />
      </div>

      <div class="flex-1 max-w-[500px] mx-[60px]">
        <input v-model="search" @input="handleSearch" class="w-full h-[44px] rounded-lg bg-[#F5F5F5] px-4 outline-none focus:ring-1 focus:ring-gray-300 ps-[50px]" :placeholder="t.search" />
        <img class="mt-[-30px] ms-[20px]" src="../image/search.png" alt="">
      </div>

      <div class="flex items-center gap-20 text-[14px] text-[#111111B2] mt-[10px]">
        <div class="flex flex-col items-center cursor-pointer hover:text-black gap-1">
          <img class="w-[22px]" src="../image/taqqos.png" />
          <span>{{ t.compare }}</span>
        </div>

        <div @click="goToCart" class="flex flex-col items-center cursor-pointer hover:text-black gap-1 relative">
          <img class="w-[22px]" src="../image/shopping.png"/>
          <span v-if="cartCount > 0" class="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-[16px] h-[16px] flex items-center justify-center rounded-full">{{ cartCount }}</span>
          <span>{{ t.cart }}</span>
        </div>

        <div @click="openFavorites = true" class="flex flex-col items-center cursor-pointer hover:text-black gap-1 relative">
          <div class="relative">
            <img src="../image/like.png" alt="">
            <span v-if="favorites.length > 0" class="absolute -top-1.5 -right-2 bg-red-500 text-white text-[9px] font-bold rounded-full w-[16px] h-[16px] flex items-center justify-center">
              {{ favorites.length }}
            </span>
          </div>
          <span>Sevimlilar</span>
        </div>

        <div class="flex flex-col items-center cursor-pointer hover:text-black gap-1">
          <img class="w-[22px]" src="../image/vid.png" />
          <span>Kompyuter yig'ish</span>
        </div>
      </div>
    </div>

  <div class="mt-[10px]">
    <div class="ms-[120px] flex items-center gap-8 py-3 text-[14px]">
      <div @click="toggleCatalog" class="flex items-center justify-center gap-2 bg-[#FF0000] text-white px-4 py-2 rounded cursor-pointer min-w-[110px]">
        <template v-if="!isCatalogOpen">
          <img src="../image/turt.png" class="w-[16px]" />
          <span>{{ t.catalog }}</span>
        </template>

        <template v-else>
          <span>✕</span>
          <span class="text-[12px font-medium">yopish</span>
        </template>
      </div>

      <div class="flex items-center gap-2 cursor-pointer hover:text-black">
        <img src="../image/laptop.png" class="w-[18px]" />
        <span>{{ t.laptop }}</span>
      </div>

      <div class="cursor-pointer hover:text-black">
        <span>{{ t.brands }}</span>
        <h2 class="w-[99px] h-[2px] bg-[#FF0000]"></h2>
      </div>

      <div class="flex items-center gap-2 cursor-pointer hover:text-black">
        <img src="../image/wallet.png" class="w-[18px]" />
        <span>UZS/USD</span>
        </div>
      </div>
    </div>
    </header>
  <div class="w-full h-[1px] bg-gray-300 "></div>

  <div v-if="isCatalogOpen" class="fixed inset-0 z-50 cursor-pointer">
    <div class="absolute inset-0 bg-black bg-opacity-20" @click="closeCatalog"></div>

  <div class="absolute top-[212px] left-[120px] w-[960px] bg-white shadow-xl flex z-50">
    <div class="w-[250px] border-r">
      <div @mouseenter="activeCategory = 'acoustic'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">💻 Kompyuter akustikasi</div>
      <div @mouseenter="activeCategory = 'camera'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">📷 Kamera Web</div>
      <div @mouseenter="activeCategory = 'mouse'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">🖱 Sichqoncha</div>
      <div @mouseenter="activeCategory = 'ups'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">🔌 UPS</div>
      <div @mouseenter="activeCategory = 'processor'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">🧠 Processor</div>
      <div @mouseenter="activeCategory = 'printer'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">🖨 Printer</div>
      <div @mouseenter="activeCategory = 'keyboard'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">⌨️ Keyslar</div>
      <div @mouseenter="activeCategory = 'gpu'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">🎮 Videokarta</div>
      <div @mouseenter="activeCategory = 'monitor'" class="p-3 hover:bg-[#FF0000] hover:text-white cursor-pointer">🖥 Monitor</div>
  </div>

      <div class="flex-1 p-5 text-red-500 space-y-2">
        <div v-for="(item, index) in catalogData[activeCategory]" :key="index" class="cursor-pointer hover:underline">{{ item }}</div>
      </div>
    </div>
  </div>

  <div v-if="openFavorites" class="fixed inset-0 z-[100] flex">
    <div class="flex-1 bg-black bg-opacity-40 backdrop-blur-sm transition-opacity" @click="openFavorites = false"></div>
    
    <div class="w-[420px] bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
      <div class="flex items-center justify-between px-6 py-5 border-b">
        <div class="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-red-500 fill-red-500" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h2 class="text-xl font-bold text-gray-800">Sevimlilar</h2>
          <span v-if="favorites.length > 0" class="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">{{ favorites.length }}</span>
        </div>
        <button @click="openFavorites = false" class="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <svg class="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="flex-1 overflow-y-auto p-4">
        <div v-if="favorites.length === 0" class="flex flex-col items-center justify-center h-full text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20 mb-4 text-gray-300" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" fill="none">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p class="text-lg font-medium">Sevimli mahsulotlar yo'q</p>
          <p class="text-sm mt-1">Mahsulotlarga yurak bosib qo'shing</p>
          <button @click="openFavorites = false" class="mt-6 bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors">Mahsulotlarni ko'rish</button>
        </div>

        <div v-else class="space-y-3">
          <div v-for="item in favorites" :key="item.id" class="flex gap-4 p-3 rounded-xl border border-gray-100 hover:border-red-200 hover:shadow-md transition-all bg-white">
            <div @click="goToProduct(item); openFavorites = false" class="w-24 h-24 flex-shrink-0 cursor-pointer">
              <img :src="item.image" class="w-full h-full object-contain rounded-lg">
            </div>
            
            <div class="flex-1 flex flex-col justify-between py-1">
              <div>
                <p @click="goToProduct(item); openFavorites = false" class="font-medium text-gray-800 text-sm cursor-pointer hover:text-red-500 transition-colors line-clamp-2">{{ item.name }}</p>
                <p class="text-red-500 font-bold mt-1">{{ item.price }}</p>
              </div>
              
              <div class="flex gap-2 mt-2">
                <button @click="goToProduct(item); openFavorites = false" class="flex-1 bg-red-500 text-white text-xs font-medium py-1.5 px-3 rounded-lg hover:bg-red-600 transition-colors">Ko'rish</button>
                <button @click="removeFavorite(item.id)" class="border border-red-200 text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="O'chirish">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup>
    import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
    import { useRouter, useRoute } from 'vue-router'

    const router = useRouter()
    const route = useRoute()

    const isLangOpen = ref(false)
    const currentLang = ref('UZ')
    const search = ref('')
    const cartCount = ref(0)
    const isCatalogOpen = ref(false)
    const activeCategory = ref('camera')
    const openFavorites = ref(false)
    const favorites = ref([])

    const toggleLang = () => {
      isLangOpen.value = !isLangOpen.value
    }

    const changeLang = (lang) => {
      currentLang.value = lang
      isLangOpen.value = false
      localStorage.setItem('lang', lang)
    }

    const translations = {
      UZ: { 
        welcome: "OnePC ga xush kelibsiz!", 
        address: "Bizning manzillarimiz", 
        contact: "Biz bilan bog'lanish", 
        about: "Biz haqimizda", 
        theme: "Mavzu", 
        search: "Qidiruv...", 
        compare: "Taqqoslash", 
        cart: "Savat", 
        favorites: "Sevimlilar", 
        build: "Kompyuter yig'ish",
        catalog: "Katalog",
        laptop: "Noutbuk sotib olish",
        brands: "Barcha brendlar"
      },

      RU: { 
        welcome: "Добро пожаловать в OnePC!", 
        address: "Наши адреса", 
        contact: "Связаться с нами", 
        about: "О нас", 
        theme: "Тема", 
        search: "Поиск...", 
        compare: "Сравнение", 
        cart: "Корзина", 
        favorites: "Избранное", 
        build: "Сборка ПК",
        catalog: "Каталог",
        laptop: "Купить ноутбук",
        brands: "Все бренды"
      },

      EN: { 
        welcome: "Welcome to OnePC!", 
        address: "Our locations", 
        contact: "Contact us", 
        about: "About us", 
        theme: "Theme", 
        search: "Search...", 
        compare: "Compare", 
        cart: "Cart", 
        favorites: "Favorites", 
        build: "Build PC",
        catalog: "Catalog",
        laptop: "Buy a laptop",
        brands: "All brands"
      }
    }

    const t = computed(() => translations[currentLang.value])

    const handleSearch = () => {
      window.dispatchEvent(new CustomEvent('searchUpdated', {
        detail: search.value.toLowerCase()
      }))
    }

    const goToCart = () => router.push('/cart')

    const goHome = () => {
      search.value = ''
      handleSearch()   
      router.push('/')
    }

    watch(() => route.path, (newPath) => {
      if (newPath === '/') {
        search.value = ''
        handleSearch()   
      }
    })

    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart')) || []
      cartCount.value = cart.reduce((s, i) => s + (i.quantity || 1), 0)
    }

    const loadFavorites = () => {
      favorites.value = JSON.parse(localStorage.getItem('favorites')) || []
    }

    const removeFavorite = (id) => {
      const index = favorites.value.findIndex(f => f.id === id)
      if (index !== -1) {
        favorites.value.splice(index, 1)
        localStorage.setItem('favorites', JSON.stringify(favorites.value))
      }
    }

    const goToProduct = (item) => {
      router.push({
        path: '/page',
        query: { id: item.id, name: item.name, price: item.price, image: item.image }
      })
    }

    let intervalId
    onMounted(() => {
      const savedLang = localStorage.getItem('lang')
      if (savedLang) currentLang.value = savedLang

      updateCartCount()
      window.addEventListener('cartUpdated', updateCartCount)

      loadFavorites()
      intervalId = setInterval(loadFavorites, 500)
    })

    onUnmounted(() => {
      window.removeEventListener('cartUpdated', updateCartCount)
      if (intervalId) clearInterval(intervalId)
    })

    const toggleCatalog = () => {
      isCatalogOpen.value = !isCatalogOpen.value
    }

    const closeCatalog = () => {
      isCatalogOpen.value = false
    }

    const catalogData = {
      acoustic: ['Microlab', 'Edifier', 'F&D'],
      camera: ['Web', 'Hikvision', 'Go Pro', 'Canon', 'Ezviz'],
      mouse: ['Logitech', 'Bloody', 'Razer'],
      ups: ['Artel UPS', 'APC', 'CyberPower'],
      processor: ['Intel', 'AMD'],
      printer: ['HP', 'Canon', 'Epson'],
      keyboard: ['Redragon', 'HyperX', 'Logitech'],
      gpu: ['Nvidia', 'AMD Radeon'],
      monitor: ['LG', 'Samsung', 'Asus']
    }

</script>

<style scoped>
@keyframes slide-in-right {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
.animate-slide-in-right {
  animation: slide-in-right 0.3s ease-out;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>