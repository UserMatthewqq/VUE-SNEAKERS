<script setup>
import axios from 'axios';
import {onMounted, ref} from 'vue';

import CardList from '../components/CardList.vue'

const favourites = ref([]);

onMounted(async () => {
    try{
        const {data} = await axios.get('https://cdfb2d7af63b2e87.mokky.dev/favourites?_relations=items')

        favourites.value = data.map(obj => obj.item)
    } catch(err){
        console.log(err)
    }
});

</script>

<template>
    <div>
    <h2 class="text-3xl font-bold mb-8">Мои закладки</h2>
    <div class="mt-10">
        <CardList :items="favourites" is-favourites/>
    </div>
    </div>
</template>