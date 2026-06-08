<template>

  <div class="min-h-screen flex flex-col ms-[80px]">
    <main class="flex-grow p-5">
      <div v-if="productName" class="flex gap-6 p-5 rounded-lg">
        <div class="flex gap-4">

          <div class="flex flex-col gap-3">
            <img v-for="(img, index) in images" :key="index" :src="img" class="w-[120px] h-[120px] object-contain border rounded cursor-pointer" @click="productImage = img"/>
          </div>

          <div class="w-[537px] h-[384px]">
            <img :src="productImage" class="w-full h-full rounded-lg object-contain" />
          </div>
        </div>

        <div class="w-[60%] ">
          <h2 class="text-xl font-semibold mb-2">{{ productName }}</h2>
          <p class="text-gray-500 text-sm mb-2">Kategoriya: Laptop</p>
          <p class="text-gray-500 text-sm mb-4">Brand: Asus</p>
          <p class="text-red-500 font-bold text-2xl mb-4">{{ totalPrice.toLocaleString() }} UZS</p>

          <div class="flex items-center gap-4 ">
            <div class="flex items-center border rounded-lg w-[200px] h-[40px]">
              <button @click="decrease" class="px-3 py-1">
                <img src="../image/minus.svg" alt="">
              </button>
              <span class="px-12">{{ quantity }}</span>
              <button @click="increase" class="px-3 py-1">
                <img src="../image/add.svg" alt="">
              </button>
            </div>
            <button @click="addToCart" class="bg-red-500 text-white px-14 py-2 font-normal text-[16px] flex items-center gap-2 w-[200px] h-[40px]">🛒 Savatga</button>
          </div>
        </div>
      </div>


  <div class="p-6 rounded-lg mt-10 max-w-7xl mx-auto ms-[10px]">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div>
        <h2 class="text-lg font-semibold mb-4">Mahsulot haqida qisqacha</h2>

        <div class="space-y-2 text-sm">
          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Protsessor:</span>
            <span>Core i7, 13 avlod</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Kadr tezligi:</span>
            <span>120 Hz</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Ekran diagonali:</span>
            <span>14,5"</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Display ravshanligi:</span>
            <span>2880x1800</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Asosiy xotira:</span>
            <span>512 GB SSD</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Operativ xotira:</span>
            <span>16 GB</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Videokarta:</span>
            <span>Nvidia GeForce RTX 4050 6GB</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Wi-Fi standarti:</span>
            <span>802.11ax</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Batareya quvvati:</span>
            <span>70 VT</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Qo‘shimcha:</span>
            <span>Aqlli shovqinni kamaytirish</span>
          </div>
        </div>
      </div>
      
      <div class=" ms-[160px] w-[680px]">
        <h2 class="text-lg font-semibold mb-4 opacity-70 ">Xususiyatlari</h2>

        <div class="space-y-2 text-sm">
          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Vazni:</span>
            <span>1,56 kg</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Sensorli:</span>
            <span>Touchpad</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Grafik karta turi:</span>
            <span>Integratsiyalashgan</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Video xotira hajmi:</span>
            <span>SMA</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Operativ xotira turi:</span>
            <span>DDR 5</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Saqlovchi disk turi:</span>
            <span>SSD</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Orqa yoritgichli klaviatura:</span>
            <span>Bor</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Veb kamera:</span>
            <span>Mavjud</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Operatsion tizim:</span>
            <span>Windows</span>
          </div>

          <div class="flex justify-between border-b border-dashed pb-1">
            <span>Operatsion tizim:</span>
            <span>Windows</span>
          </div>
        </div>
      </div>

    </div>
  </div>

      <!-- <div class="ps-[20px] mt-10">
        <h1 class="text-[36px] text-[#111111] font-medium">Keyslar</h1>
        <p class="w-[120px] h-[2px] bg-red-600"></p>
      </div> -->

      <!-- <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10">
            <div class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[230px] h-[344px] ms-[20px]">
              <span class="absolute top-2 right-2 "><img src="../images/like.png" alt=""></span>
              <img src="/images/asuss.png" class="w-[320px] h-[196px] object-contain mb-4">
              <p class="text-sm font-medium">Asus ZenBook Pro</p>
              <p class="text-red-500 font-bold">8,680,000 UZS</p>
              <button @click="addToCart({ id: 1, name: 'Asus ZenBook Pro', price: '8,680,000 UZS', image: '/images/asuss.png' })"  class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
            </div>
    
            <div class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[230px] h-[344px] ms-[-40px]">
              <span class="absolute top-2 right-2 text-gray-400"><img src="../images/like.png" alt=""></span>
              <img src="/images/geta.png" class="w-[320px] h-[196px] object-contain mb-4">
              <p class="text-sm font-medium">MSI Thin</p>
              <p class="text-red-500 font-bold">7,000,000 UZS</p>
              <button @click="addToCart({ id: 2, name: 'MSI Thin', price: '7,000,000 UZS', image: '/images/geta.png' })" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
            </div>
    
            <div class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[230px] h-[344px] ms-[-80px]">
              <span class="absolute top-2 right-2 text-gray-400"><img src="../images/like.png" alt=""></span>
              <img src="/images/tuf.png" class="w-[320px] h-[196px] object-contain mb-4">
              <p class="text-sm font-medium">Asus TUF Gaming</p>
              <p class="text-red-500 font-bold">8,500,000 UZS</p>
              <button @click="addToCart({ id: 3, name: 'Asus TUF Gaming', price: '8,500,000 UZS', image: '/images/tuf.png' })" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
            </div>
    
            <div class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[230px] h-[344px] ms-[-120px]">
              <span class="absolute top-2 right-2 text-gray-400"><img src="../images/like.png" alt=""></span>
              <img src="/images/black.png" class="w-[320px] h-[196px] object-contain mb-4">
              <p class="text-sm font-medium">Lenovo Legion</p>
              <p class="text-red-500 font-bold">9,200,000 UZS</p>
              <button @click="addToCart({ id: 4, name: 'Lenovo Legion', price: '9,200,000 UZS', image: '/images/black.png' })" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
            </div>
    
            <div class="bg-white p-3 rounded-lg border hover:shadow-lg hover:border-red-600 hover:cursor-pointer relative w-[230px] h-[344px] ms-[-160px]">
              <span class="absolute top-2 right-2 text-gray-400"><img src="../images/like.png" alt=""></span>
              <img src="/images/multik.png" class="w-[320px] h-[196px] object-contain mb-4">
              <p class="text-sm font-medium">HP Victus</p>
              <p class="text-red-500 font-bold">5,800,000 UZS</p>
              <button @click="addToCart({ id: 5, name: 'HP Victus', price: '5,800,000 UZS', image: '/images/multik.png' })" class="mt-2 w-full bg-red-500 text-white py-1 rounded">🛒 Savatga</button>
            </div>
    
          </div> -->
    </main>
  </div>
</template>

<script setup>
    import { useRoute } from 'vue-router'
    import { ref, onMounted, computed } from 'vue'

    const route = useRoute()

const productName = ref('')
const productPrice = ref(0)
const productImage = ref('')
const images = ref([])
const quantity = ref(1)

const parsePrice = (val) => {
  if (!val) return 0
  return Number(String(val).replace(/[^\d]/g, '')) || 0
}

const totalPrice = computed(() => {
  return productPrice.value * quantity.value
})

onMounted(() => {
  productName.value = route.query.name || ''

  productPrice.value = parsePrice(route.query.price)

  productImage.value = route.query.image || ''

  images.value = [
    productImage.value,
    '/images/asuss.png',
    '/images/tuf.png'
  ]
})

const increase = () => {
  quantity.value++
}

const decrease = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const addToCart = () => {
  const product = {
    name: productName.value,
    price: productPrice.value,
    image: productImage.value,
    quantity: quantity.value
  }

  let cart = JSON.parse(localStorage.getItem('cart')) || []

  const existing = cart.find(item => item.name === product.name)

  if (existing) {
    existing.quantity += product.quantity
  } else {
    cart.push(product)
  }

  localStorage.setItem('cart', JSON.stringify(cart))
  window.dispatchEvent(new Event('cartUpdated'))
}
</script>