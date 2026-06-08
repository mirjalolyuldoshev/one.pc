<template>

  <div class=" flex flex-col bg-gray-50">
    <main class="flex-grow p-10">
      <div class="mb-5 text-sm ms-[80px]">
        <span class="text-[#111111] text-[16px] font-normal cursor-pointer hover:text-black" @click="goHome">Bosh sahifa</span>
        <span class="mx-2 ">></span>
        <span class="text-[#FF0000] text-[16px] font-normal">Savatcha</span>
      </div>
      <h1 class="text-[36px] font-semibold mb-6 ms-[80px] mt-[50px]">Savatcha</h1>

      <div class="flex gap-10">
        <div class="flex-1">
          <div v-if="cart.length" class="w-[704px]  ms-[80px]">
            <div v-for="(item, index) in cart" :key="index" class=" flex items-center gap-5 border p-4 rounded-lg mb-4 bg-white">
              <img :src="item.image" class="w-[90px] h-[90px] object-contain"/>

              <div class="flex-1">
                <h2 class="font-normal text-[20px] uppercase text-sm">{{ item.name }}</h2>
                <p class="text-[#111111] font-bold text-[16px] mt-1">{{ formatPrice(itemTotalPrice(item)) }} UZS</p>

                <div class="flex  gap-12 mt-3 border w-fit px-3 py-1 rounded">
                  <button @click="decrease(index)" class="text-lg">
                    <img src="../image/minus.svg" alt="">
                  </button>
                  <span>{{ item.quantity }}</span>
                  <button @click="increase(index)" class="text-lg">
                    <img src="../image/add.svg" alt="">
                  </button>
                </div>
              </div>

              <button @click="removeItem(index)" class="text-red-500 text-xl">
                <img class="w-[24px] h-[24px] mt-[-55px]" src="/images/trash.svg" alt="">
              </button>
            </div>
          </div>
        </div>

        <div class="w-[355px] h-[255px] relative left-[-660px] bg-white border rounded-lg p-5 ">
          <h2 class="font-semibold mb-4">Buyurtmangiz</h2>
          <div class="flex justify-between text-sm mb-2">
            <span>{{ totalItems }} mahsulotlar</span>
            <span>{{ formatPrice(totalPrice) }} UZS</span>
          </div>

          <div class="flex justify-between text-sm mb-2">
            <span>Yetkazib berish</span>
            <span>Bepul</span>
          </div>

          <div class="border-t my-3"></div>
          <div class="flex justify-between font-semibold mb-4">
            <span>Umumiy narx</span>
            <span>{{ formatPrice(totalPrice) }} UZS</span>
          </div>

          <button @click="goToCheckout" :disabled="cart.length === 0" class="w-full py-2 rounded mt-[24px] transition" :class="cart.length === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed':'bg-red-500 text-white hover:bg-red-600 font-medium text-[16px]'">Rasmiylashtirish</button>
        </div>
      </div>
    </main>
  </div>
</template>



<script setup>
    import { ref, onMounted, computed } from 'vue';
    import { useRouter } from 'vue-router';

    const router = useRouter();
    const cart = ref([]);

    const loadCart = () => {
      cart.value = JSON.parse(localStorage.getItem('cart')) || [];
    };

    const saveCart = () => {
      localStorage.setItem('cart', JSON.stringify(cart.value));
      window.dispatchEvent(new Event('cartUpdated'))
    };

    const getPriceNumber = (price) => {
      return Number(String(price).replace(/[^0-9]/g, ''));
    };

    const formatPrice = (price) => {
      return Number(price).toLocaleString();
    };

    const removeItem = (index) => {
      cart.value.splice(index, 1);
      saveCart();
    };

    const increase = (index) => {
      cart.value[index].quantity++;
      saveCart();
    };

    const decrease = (index) => {
      if (cart.value[index].quantity > 1) {
        cart.value[index].quantity--;
        saveCart();
      }
    };

    const itemTotalPrice = (item) => {
      return getPriceNumber(item.price) * item.quantity;
    };

    const totalPrice = computed(() => {
      return cart.value.reduce((sum, item) => {
        return sum + itemTotalPrice(item);
      }, 0);
    });

    const totalItems = computed(() => {
      return cart.value.reduce((sum, item) => {
        return sum + item.quantity;
      }, 0);
    });

    const goHome = () => {
      router.push('/');
    };

    const goToCheckout = () => {
      if (cart.value.length === 0) return;

      cart.value = [];
      saveCart();
      router.push('/checkout');
    };

    onMounted(() => {
      loadCart();
      window.addEventListener('focus', loadCart);
    });
</script>