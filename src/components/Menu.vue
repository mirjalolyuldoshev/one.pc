<template>

  <div class="relative w-[1560px] h-[460px] ms-[120px] mt-8 overflow-hidden rounded-lg">
    <div class="flex transition-transform duration-700" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
      <img src="../image/carousel.png" alt="Banner 1" class="w-[1560px] flex-shrink-0 h-[460px] object-cover rounded-lg" />
      <img src="../image/carousel.png" alt="Banner 2" class="w-[1560px] flex-shrink-0 h-[460px] object-cover rounded-lg" />
      <img src="../image/carousel.png" alt="Banner 3" class="w-[1560px] flex-shrink-0 h-[460px] object-cover rounded-lg" />
      <img src="../image/carousel.png" alt="Banner 4" class="w-[1560px] flex-shrink-0 h-[460px] object-cover rounded-lg" />
    </div>

    <button @click="prevSlide" class="absolute left-4 top-1/2 -translate-y-1/2 text-black px-3 py-2 rounded">
      <img src="../image/arrow-circle-left.png" alt="">
    </button>

    <button @click="nextSlide" class="absolute right-4 top-1/2 -translate-y-1/2 text-black px-3 py-2 rounded">
      <img src="../image/arrow-circle-right.png" alt="">
    </button>
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
      <span v-for="i in totalSlides" :key="i" @click="currentSlide = i - 1" class="w-3 h-3 rounded-full cursor-pointer" :class="currentSlide === i - 1 ? 'bg-red-500' : 'bg-white'"></span>
    </div>
  </div>


  <div class="min-h-screen p-4 space-y-10 mt-[40px] ms-[105px]">
    <!-- Yangi kelgan mahsulotlar -->
    <div v-if="filteredProducts.filter(p => p.category === 'yangi').length > 0">
      <h2 class="font-semibold mb-4 text-[36px]">Yangi kelgan mahsulotlar</h2>
      <div class="w-[420px] h-1 bg-red-500 mt-2 mb-4 rounded"></div>
      <div class="flex flex-wrap gap-4">
        <div v-for="item in filteredProducts.filter(p => p.category === 'yangi')" :key="item.id" @click="goToPage(item)" class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[300px] h-[344px]">
          <span @click.stop="toggleFavorite(item)" class="absolute top-2 right-2 z-10 cursor-pointer transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 transition-colors duration-200" :class="isFavorite(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" :fill="isFavorite(item.id) ? 'currentColor' : 'none'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </span>
          <img :src="item.image" class="w-[320px] h-[196px] object-contain mb-4">
          <p class="text-sm font-medium">{{ item.name }}</p>
          <p class="text-red-500 font-bold">{{ item.price }}</p>
          <button @click.stop="addToCart(item)" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
        </div>
      </div>
    </div>

    <!-- Keyslar -->
    <div v-if="filteredProducts.filter(p => p.category === 'keys').length > 0">
      <h2 class="font-semibold mb-4 text-[36px]">Keyslar</h2>
      <div class="w-32 h-1 bg-red-500 mt-2 mb-4 rounded"></div>
      <div class="flex flex-wrap gap-4">
        <div v-for="item in filteredProducts.filter(p => p.category === 'keys')" :key="item.id" @click="goToPage(item)" class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[300px] h-[344px]">
          <span @click.stop="toggleFavorite(item)" class="absolute top-2 right-2 z-10 cursor-pointer transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 transition-colors duration-200" :class="isFavorite(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" :fill="isFavorite(item.id) ? 'currentColor' : 'none'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </span>
          <img :src="item.image" class="w-[320px] h-[196px] object-contain mb-6">
          <p class="text-sm font-medium">{{ item.name }}</p>
          <p class="text-red-500 font-bold">{{ item.price }}</p>
          <button @click.stop="addToCart(item)" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
        </div>
      </div>
    </div>

    <!-- Quloqchinlar -->
    <div v-if="filteredProducts.filter(p => p.category === 'quloqchin').length > 0">
      <h2 class="font-semibold mb-4 text-[36px]">Quloqchinlar</h2>
      <div class="w-[220px] h-1 bg-red-500 mt-2 mb-4 rounded"></div>
      <div class="flex flex-wrap gap-4">
        <div v-for="item in filteredProducts.filter(p => p.category === 'quloqchin')" :key="item.id" @click="goToPage(item)" class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[300px] h-[344px]">
          <span @click.stop="toggleFavorite(item)" class="absolute top-2 right-2 z-10 cursor-pointer transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 transition-colors duration-200" :class="isFavorite(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" :fill="isFavorite(item.id) ? 'currentColor' : 'none'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </span>
          <img :src="item.image" class="w-[320px] h-[196px] object-contain mb-6">
          <p class="text-sm font-medium">{{ item.name }}</p>
          <p class="text-red-500 font-bold">{{ item.price }}</p>
          <button @click.stop="addToCart(item)" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
        </div>
      </div>
    </div>

    <!-- Sichqoncha -->
    <div v-if="filteredProducts.filter(p => p.category === 'sichqoncha').length > 0">
      <h2 class="font-semibold mb-4 text-[36px]">Kompyuter sichqonchasi</h2>
      <div class="w-[420px] h-1 bg-red-500 mt-2 mb-4 rounded"></div>
      <div class="flex flex-wrap gap-4">
        <div v-for="item in filteredProducts.filter(p => p.category === 'sichqoncha')" :key="item.id" @click="goToPage(item)" class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[300px] h-[344px]">
          <span @click.stop="toggleFavorite(item)" class="absolute top-2 right-2 z-10 cursor-pointer transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 transition-colors duration-200" :class="isFavorite(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" :fill="isFavorite(item.id) ? 'currentColor' : 'none'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </span>
          <img :src="item.image" class="w-[320px] h-[196px] object-contain mb-6">
          <p class="text-sm font-medium">{{ item.name }}</p>
          <p class="text-red-500 font-bold">{{ item.price }}</p>
          <button @click.stop="addToCart(item)" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
        </div>
      </div>
    </div>

    <!-- Klaviatura -->
    <div v-if="filteredProducts.filter(p => p.category === 'klaviatura').length > 0">
      <h2 class="font-semibold mb-4 text-[36px]">Klaviatura</h2>
      <div class="w-40 h-1 bg-red-500 mt-2 mb-4 rounded"></div>
      <div class="flex flex-wrap gap-4">
        <div v-for="item in filteredProducts.filter(p => p.category === 'klaviatura')" :key="item.id" @click="goToPage(item)" class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[300px] h-[344px]">
          <span @click.stop="toggleFavorite(item)" class="absolute top-2 right-2 z-10 cursor-pointer transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 transition-colors duration-200" :class="isFavorite(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" :fill="isFavorite(item.id) ? 'currentColor' : 'none'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </span>
          <img :src="item.image" class="w-[320px] h-[196px] object-contain mb-6">
          <p class="text-sm font-medium">{{ item.name }}</p>
          <p class="text-red-500 font-bold">{{ item.price }}</p>
          <button @click.stop="addToCart(item)" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
        </div>
      </div>
    </div>

    <!-- Mikrofon -->
    <div v-if="filteredProducts.filter(p => p.category === 'mikrofon').length > 0">
      <h2 class="font-semibold mb-4 text-[36px]">Mikrofonlar</h2>
      <div class="w-48 h-1 bg-red-500 mt-2 mb-4 rounded"></div>
      <div class="flex flex-wrap gap-4">
        <div v-for="item in filteredProducts.filter(p => p.category === 'mikrofon')" :key="item.id" @click="goToPage(item)" class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[300px] h-[344px]">
          <span @click.stop="toggleFavorite(item)" class="absolute top-2 right-2 z-10 cursor-pointer transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 transition-colors duration-200" :class="isFavorite(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" :fill="isFavorite(item.id) ? 'currentColor' : 'none'">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </span>
          <img :src="item.image" class="w-[320px] h-[196px] object-contain mb-6">
          <p class="text-sm font-medium">{{ item.name }}</p>
          <p class="text-red-500 font-bold">{{ item.price }}</p>
          <button @click.stop="addToCart(item)" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
        </div>
      </div>
    </div>
  </div>

  <div class="mt-[40px] ms-[120px] flex gap-4">
    <img class="w-[980px] h-[500px] object-cover rounded-lg" src="/images/komp.jpg" alt="">
    <img class="w-[580px] h-[500px] object-cover rounded-lg" src="/images/gazz.jpg" alt="">
  </div>

  <!-- Kuller -->
  <div class="ms-[120px] mt-[50px]" v-if="filteredProducts.filter(p => p.category === 'kuller').length > 0">
    <h2 class="font-semibold mb-4 text-[36px]">Kuller</h2>
    <div class="w-32 h-1 bg-red-500 mt-2 mb-4 rounded"></div>
    <div class="flex flex-wrap gap-4">
      <div v-for="item in filteredProducts.filter(p => p.category === 'kuller')" :key="item.id" @click="goToPage(item)" class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[300px] h-[344px]">
        <span @click.stop="toggleFavorite(item)" class="absolute top-2 right-2 z-10 cursor-pointer transition-transform hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 transition-colors duration-200" :class="isFavorite(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-400'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" :fill="isFavorite(item.id) ? 'currentColor' : 'none'">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </span>
        <img :src="item.image" class="w-[320px] h-[196px] object-contain mb-6">
        <p class="text-sm font-medium">{{ item.name }}</p>
        <p class="text-red-500 font-bold">{{ item.price }}</p>
        <button @click.stop="addToCart(item)" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
      </div>
    </div>
  </div>

  <div class="p-6 ms-[100px] mt-[50px] mb-20">
    <div class="mb-4">
      <h2 class="font-semibold text-[36px]">Chegirmadagi mahsulotlar</h2>
      <div class="w-[450px] h-1 bg-red-500 mt-2 rounded"></div>
    </div>
    <div class="relative overflow-hidden">
      <button @click="prevSlides" class="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center z-10">
        <img src="../image/arrow-circle-left.png" alt="">
      </button>
      <button @click="nextSlides" class="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex z-10">
        <img class="ms-[-200px]" src="../image/arrow-circle-right.png" alt="">
      </button>
      <div class="flex transition-transform duration-500" :style="{ transform: `translateX(-${current * 100}%)` }">
        <div v-for="n in 4" :key="n" class="min-w-full h-[265px] flex gap-4">
          <img src="/images/hug.png" class="object-cover rounded">
          <img src="/images/img.png" class="object-cover rounded">
          <img src="/images/rename.png" class="object-cover rounded">
        </div>
      </div>

      <div class="flex justify-center mt-4 gap-2">
        <span v-for="(item, index) in slides" :key="index" @click="current = index" class="h-2 cursor-pointer transition-all duration-300" :class="current === index ? 'w-8 bg-red-500 rounded-full' : 'w-2 bg-gray-300 rounded-full'"></span>
      </div>
    </div>
  </div>

</template>


<script setup>
    import { ref, onMounted, onUnmounted } from "vue"
    import { useRouter } from 'vue-router'

    const router = useRouter()

    const isOpen = ref(false)
    const current = ref(0)
    const slides = ref([1, 2, 3, 4])
    const currentSlide = ref(0)
    const totalSlides = 4

    const favorites = ref(JSON.parse(localStorage.getItem('favorites')) || [])

    const allProducts = ref([
        { id: 1, category: 'yangi', name: 'Asus ZenBook Pro', price: '8,680,000 UZS', image: '/images/asuss.png' },
        { id: 2, category: 'yangi', name: 'MSI Thin', price: '7,000,000 UZS', image: '/images/geta.png' },
        { id: 3, category: 'yangi', name: 'Asus TUF Gaming', price: '8,500,000 UZS', image: '/images/tuf.png' },
        { id: 4, category: 'yangi', name: 'Lenovo Legion', price: '9,200,000 UZS', image: '/images/black.png' },
        { id: 5, category: 'yangi', name: 'HP Victus', price: '5,800,000 UZS', image: '/images/multik.png' },

      // Keyslar
        { id: 6, category: 'keys', name: 'Thermaltake Case', price: '1,400,000 UZS', image: '/images/kop.jpg' },
        { id: 7, category: 'keys', name: 'ASUS ROG Case', price: '6,500,000 UZS', image: '/images/art.jpg' },
        { id: 8, category: 'keys', name: 'ASUS ROG Case', price: '6,500,000 UZS', image: '/images/offt.jpg' },
        { id: 9, category: 'keys', name: 'ASUS ROG Case', price: '6,500,000 UZS', image: '/images/kop.jpg' },
        { id: 10, category: 'keys', name: 'ASUS ROG Case', price: '6,500,000 UZS', image: '/images/art.jpg' },

      // Quloqchinlar
        { id: 11, category: 'quloqchin', name: 'Razer Kraken', price: '820,000 UZS', image: '/images/krak.jpg' },
        { id: 12, category: 'quloqchin', name: 'Edifier W830NB', price: '655,000 UZS', image: '/images/artika.jpg' },
        { id: 13, category: 'quloqchin', name: 'Edifier W830NB', price: '655,000 UZS', image: '/images/boz.jpg' },
        { id: 14, category: 'quloqchin', name: 'Edifier W830NB', price: '655,000 UZS', image: '/images/artika.jpg' },
        { id: 15, category: 'quloqchin', name: 'Edifier W830NB', price: '655,000 UZS', image: '/images/bozz.jpg' },

      // Sichqoncha
        { id: 16, category: 'sichqoncha', name: 'Razer Basilisk', price: '1,140,000 UZS', image: '/images/mouse.jpg' },
        { id: 17, category: 'sichqoncha', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mouses.jpg' },
        { id: 18, category: 'sichqoncha', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mouse.jpg' },
        { id: 19, category: 'sichqoncha', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mouses.jpg' },
        { id: 20, category: 'sichqoncha', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mouse.jpg' },

      // Klaviatura
        { id: 21, category: 'klaviatura', name: 'Razer Basilisk', price: '1,140,000 UZS', image: '/images/kv.png' },
        { id: 22, category: 'klaviatura', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kvv.png' },
        { id: 23, category: 'klaviatura', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kvvz.jpg' },
        { id: 24, category: 'klaviatura', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kv.png' },
        { id: 25, category: 'klaviatura', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kvm.png' },

      // Mikrofon
        { id: 26, category: 'mikrofon', name: 'Razer Basilisk', price: '1,140,000 UZS', image: '/images/mik.jpg' },
        { id: 27, category: 'mikrofon', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mik.jpg' },
        { id: 28, category: 'mikrofon', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mik.jpg' },
        { id: 29, category: 'mikrofon', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mik.jpg' },
        { id: 30, category: 'mikrofon', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/mik.jpg' },

      // Kuller
        { id: 31, category: 'kuller', name: 'Razer Basilisk', price: '1,140,000 UZS', image: '/images/kuller.jpg' },
        { id: 32, category: 'kuller', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kuly.jpg' },
        { id: 33, category: 'kuller', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kuller.jpg' },
        { id: 34, category: 'kuller', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kuly.jpg' },
        { id: 35, category: 'kuller', name: 'Cougar Minos', price: '240,000 UZS', image: '/images/kuller.jpg' }
    ])

    const filteredProducts = ref([...allProducts.value])

    const toggleFavorite = (item) => {
      const index = favorites.value.findIndex(f => f.id === item.id)
      if (index === -1) {
        favorites.value.push(item)
      } else {
        favorites.value.splice(index, 1)
      }
      localStorage.setItem('favorites', JSON.stringify(favorites.value))
    }

    const isFavorite = (itemId) => {
      return favorites.value.some(f => f.id === itemId)
    }

    const handleSearchUpdate = (event) => {
      const searchText = event.detail.toLowerCase()

      if (searchText) {
        const result = allProducts.value.filter(item =>
        item.name.toLowerCase().includes(searchText)
      )

    if (result.length === 0) {
      filteredProducts.value = []
      router.push('/notfound')
    } else {
      filteredProducts.value = result
      router.push('/')
    }

    } else {
        filteredProducts.value = [...allProducts.value]
        router.push('/')
    }
  }

  const goToPage = (item) => {
    router.push({
      path: '/page',
      query: { id: item.id, name: item.name, price: item.price, image: item.image }
    });
  };

    const nextSlides = () => current.value = (current.value + 1) % slides.value.length
    const prevSlides = () => current.value = (current.value - 1 + slides.value.length) % slides.value.length
    const toggleModal = () => isOpen.value = !isOpen.value
    const nextSlide = () => currentSlide.value = (currentSlide.value + 1) % totalSlides
    const prevSlide = () => currentSlide.value = (currentSlide.value - 1 + totalSlides) % totalSlides

  onMounted(() => {
    setInterval(() => {
      current.value = (current.value + 1) % slides.value.length
    }, 3000)
    setInterval(nextSlide, 4000)

    window.addEventListener('searchUpdated', handleSearchUpdate)
  })

  onUnmounted(() => {
    window.removeEventListener('searchUpdated', handleSearchUpdate)
  })

  const addToCart = (item) => {
  const cart = JSON.parse(localStorage.getItem('cart')) || []

  const existingItem = cart.find(p => p.id === item.id)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1
    })
  }

    localStorage.setItem('cart', JSON.stringify(cart))

    window.dispatchEvent(new Event('cartUpdated'))
  }
</script>