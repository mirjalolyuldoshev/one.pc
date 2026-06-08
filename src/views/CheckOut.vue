<template>

  <div class="px-[80px] py-10 mt-[30px]"> 
    <div class="text-sm mb-6 ms-[40px]">
      <span class="cursor-pointer hover:text-black text-[16px] text-[#111111]" @click="goHome">Bosh sahifa</span>
      <span class="mx-2">></span>
      <span class="text-[#FF0000] text-[16px]">Rasmiylashtirish</span>
      <p class="w-[110px] h-[1px] bg-[#FF0000] ms-[107px]"></p>
    </div>

    <h1 class="text-[32px] font-semibold mb-6 ms-[40px]">Buyurtma</h1>

    <div class="grid grid-cols-2 gap-6 max-w-[800px] ms-[40px]">
      <div>
        <input v-model="name" type="text" oninput="this.value = this.value.replace(/[^a-zA-Z]/g, '')" placeholder="Ismingiz" class="w-full border h-[45px] px-4 rounded outline-none focus:ring-2 focus:ring-red-400" />
        <p v-if="errors.name" class="text-red-500 text-sm mt-1">Majburiy maydon to‘ldirilmagan</p>
      </div>

      <div>
        <input v-model="phone" type="text" oninput="this.value = this.value.replace(/[^0-9]/g, '')" placeholder="Telefon raqam" class="w-full border h-[45px] px-4 rounded outline-none focus:ring-2 focus:ring-red-400" />
        <p v-if="errors.phone" class="text-red-500 text-sm mt-1">Majburiy maydon to‘ldirilmagan</p>
      </div>

      <select class="w-full border h-[45px] px-4 rounded cursor-pointer">
        <option>Yetkazib berish</option>
        <option>Olib ketish</option>
      </select>

      <select v-model="region" class="w-full border h-[45px] px-4 rounded cursor-pointer">
        <option>Qashqadaryo</option>
        <option>Toshkent</option>
        <option>Samarqand</option>
        <option>Jizzax</option>
        <option>Andijon</option>
        <option>Namangan</option>
        <option>Qoraqalpog'izton</option>
        <option>Navoiy</option>
        <option>Buxoro</option>
        <option>Surxandaryo</option>
        <option>Sirdaryo</option>
        <option>Farg'ona</option>
      </select>

      <div>
        <select v-model="city" class="w-full border h-[45px] px-4 rounded cursor-pointer outline-none">
          <option disabled value="">Shahar tanlang</option>
          <option v-for="(item, index) in cities[region]" :key="index">{{ item }}</option>
        </select>

        <p v-if="errors.city" class="text-red-500 text-sm mt-1">Majburiy maydon to‘ldirilmagan</p>
      </div>

      <div>
        <input v-model="entrance" placeholder="Podyezd" class="w-full border h-[45px] px-4 rounded outline-none" />
        <p v-if="errors.entrance" class="text-red-500 text-sm mt-1">Majburiy maydon to‘ldirilmagan</p>
      </div>

      <div>
        <input v-model="address" placeholder="Address" class="w-full border h-[45px] px-4 rounded outline-none" />
        <p v-if="errors.address" class="text-red-500 text-sm mt-1">Majburiy maydon to‘ldirilmagan</p>
      </div>

      <div class="relative">
        <div @click="showPayment = !showPayment" class="w-[390px] border h-[45px] px-4 rounded flex items-center justify-between cursor-pointer ">
          <span class="text-gray-500">{{ selectedPayment }}</span>
          <span>
            <img src="../image/arrow-down.png" alt="">
          </span>
        </div>

        <div v-if="showPayment" class="absolute w-[388px] bg-white border rounded shadow z-10">
          <div v-for="(item, i) in payments" :key="i" @click="selectPayment(item)" class="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm">{{ item }}</div>
        </div>

        <p v-if="errors.payment" class="text-red-500 text-sm mt-1">To‘lov turini tanlang</p>
      </div>

      <textarea v-model="comment" placeholder="Kuryer uchun izoh" class="w-full border h-[120px] p-4 rounded col-span-2"></textarea>
      <button @click="goToEnd" class="w-[240px] col-span-2 bg-[#FF0000] ms-[560px] text-white py-3 rounded hover:bg-red-600">Buyurtmani rasmiylashtirish</button>
    </div>
  </div>

</template>



<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const name = ref('')
const phone = ref('')
const region = ref('Qashqadaryo')
const city = ref('')
const address = ref('')
const entrance = ref('')
const comment = ref('')

const showPayment = ref(false)

const payments = [
  "Payme",
  "Click",
  "Uzum Bank",
  "Xazna",
  "Humo",
  "Mahsulotni olganda (naqt)"
]

const cities = {

  Toshkent: [
    "Chilonzor",
    "Yunusobod",
    "Olmazor",
    "Sergeli",
    "Bektemir"
  ],

  Jizzax: [
    "Jizzax shahri",
    "G'allaorol",
    "Zomin",
    "Do'stlik",
    "Paxtakor"
  ],

  Samarqand: [
    "Samarqand shahri",
    "Urgut",
    "Kattaqo'rg'on",
    "Bulung'ur"
  ],

  Qashqadaryo: [
    "Qarshi",
    "Shahrisabz",
    "Koson",
    "G'uzor"
  ],

  Andijon: [
    "Andijon shahri",
    "Asaka",
    "Xonobod"
  ],

  Namangan: [
    "Namangan shahri",
    "Chortoq",
    "Kosonsoy"
  ],

  "Qoraqalpog'izton": [
    "Nukus",
    "Xo'jayli",
    "Beruniy"
  ],

  Navoiy: [
    "Navoiy shahri",
    "Zarafshon",
    "Karmana"
  ],

  Buxoro: [
    "Buxoro shahri",
    "G'ijduvon",
    "Kogon"
  ],

  Surxandaryo: [
    "Termiz",
    "Denov",
    "Sherobod"
  ],

  Sirdaryo: [
    "Guliston",
    "Yangiyer",
    "Shirin"
  ],

  "Farg'ona": [
    "Farg'ona shahri",
    "Qo'qon",
    "Marg'ilon"
  ]
}

const selectedPayment = ref("To‘lov turlari")

const selectPayment = (item) => {
  selectedPayment.value = item
  showPayment.value = false
}

const errors = ref({
  name: false,
  phone: false,
  city: false,
  address: false,
  entrance: false,
  payment: false
})

const goHome = () => {
  router.push('/')
}

const goToEnd = () => {

  errors.value = {
    name: false,
    phone: false,
    city: false,
    address: false,
    entrance: false,
    payment: false
  }

  let hasError = false

  if (!name.value) {
    errors.value.name = true
    hasError = true
  }

  if (!phone.value) {
    errors.value.phone = true
    hasError = true
  }

  if (!city.value) {
    errors.value.city = true
    hasError = true
  }

  if (!address.value) {
    errors.value.address = true
    hasError = true
  }

  if (!entrance.value) {
    errors.value.entrance = true
    hasError = true
  }

  if (selectedPayment.value === "To‘lov turlari") {
    errors.value.payment = true
    hasError = true
  }

  if (hasError) return

  router.push('/end')
}

</script>