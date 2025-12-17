<script setup>

import {ref, inject, computed} from 'vue'
import axios from 'axios'

import DrawerHead from './DrawerHead.vue'
import CartItemList from './CartItemList.vue'
import InfoBlock from './InfoBlock.vue'


const props = defineProps({
        totalPrice: Number,
        vatPrice: Number,
    })

const {cart, closeDrawer} = inject('cart')

const isCreating = ref(false)
const orderId = ref(null)

const createOrder = async () => {
  try {
    isCreating.value = true
    const {data} = await axios.post(`https://cdfb2d7af63b2e87.mokky.dev/orders`,{
      items: cart.value,
      totalPrice: props.totalPrice.value,
    })

    cart.value = []

    orderId.value = data.id;
  } catch(err){
    console.log(err)
  } finally{
    isCreating.value = false
  }
}

const buttonDisabled = computed(() => isCreating.value || cartIsEmpty.value)
const cartIsEmpty = computed(() => cart.value.length === 0)


</script>

<template>
  <div>
    <div class="fixed top-0 left-0 h-full w-full bg-black z-10 opacity-70"></div>
    <div class="bg-white w-96 h-full fixed right-0 top-0 z-20 p-8">
        <DrawerHead />

        <div v-if="!totalPrice || orderId" class="flex h-full items-center ">
        <InfoBlock 
        v-if="!totalPrice && !orderId"
        title="Корзина пустая" 
        description="Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ." 
        image-url="/package-icon.png"
        />
        <InfoBlock 
        v-if="orderId" 
        title="Заказ оформлен" 
        :description="`Ваш заказ №${orderId} скоро будет передан курьерской службе`" 
        image-url="/order-success-icon.png"
        />
        </div>
       


        <div v-else>
        <CartItemList />
        <div class="flex flex-col gap-4 my-7">

            <div class="flex gap-2">
                <span>Итого:</span>
                <div class="flex-1 border-b border-dashed"></div>
                <b>{{ totalPrice }} Р</b>
            </div>

            <div class="flex gap-2">
                <span>Налог:</span>
                <div class="flex-1 border-b border-dashed"></div>
                <b>{{ vatPrice }} Р</b>
            </div>
        </div>
        <button v-if="totalPrice"
        :disabled="buttonDisabled"
        @click="createOrder"
        class="disabled:bg-slate-400 bg-green-500 w-full rounded-xl py-3 text-white hover:bg-green-600 transition active:bg-green-700 cursor-pointer"
        >
        Оформить заказ
        </button>
        </div>
    </div>
  </div>
</template>