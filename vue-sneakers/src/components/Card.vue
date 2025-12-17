<script setup>

defineProps({
    id: Number,
    imageUrl: String,
    title: String,
    price: Number,
    isFavourite: Boolean,
    isAdded: Boolean,
    onClickFavourite: Function,
    onClickAdd: Function,

  })

</script>

<template>
     <div class="relative bg-white border-slate-100 rounded-3xl  p-8 cursor-pointer hover:-translate-y-2 hover:shadow-xl transition">

        <img
        v-if="onClickFavourite" 
        :src="!isFavourite ? '/like-1.svg' : '/like-2.svg'" 
        alt="like 2" 
        class="absolute top-8 left-8"
        @click="onClickFavourite"
        />

        <img :src="imageUrl" alt="sneaker" />
        <p class="mt-2">{{ title }}</p>

        <div class="flex justify-between mt-5">
          <div class="flex flex-col">
            <span class="text-slate-400">Цена</span>
            <b>{{ price }} руб.</b>
          </div>
          <img v-if="onClickAdd" @click="onClickAdd"  :src="!isAdded ? '/plus.svg' : '/checked.svg'" alt="Plus" />
        </div>
      </div>
</template>