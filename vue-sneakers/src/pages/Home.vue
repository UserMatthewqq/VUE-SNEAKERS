<script setup>
import {reactive , watch, ref, onMounted} from 'vue';
import CardList from '../components/CardList.vue';
import axios from 'axios';
import { inject } from 'vue';
import debounce from 'lodash.debounce';

const {addToCart , removeFromCart , cart} = inject('cart')

const items = ref([])

const filters = reactive({
  sortBy: 'title',
  searchQuerry: ''
})


const onClickAddPlus = (item) => {
  if(!item.isAdded){
    addToCart(item);
  }else{
    removeFromCart(item);
  }
}
 
const onChangeSelect = event => {
  filters.sortBy = event.target.value
}

const onChangeSearchInput = debounce((event) => {
  filters.searchQuerry = event.target.value
}, 500)

const addToFavourite =  async (item) =>{
  try {

    if(!item.isFavourite){
      const obj ={
      item_id: item.id,
    }

    
    item.isFavourite = true;

    const {data} = await axios.post('https://cdfb2d7af63b2e87.mokky.dev/favourites', obj)

    item.favouriteId = data.id;
    }else {
      item.isFavourite = false;
      await axios.delete(`https://cdfb2d7af63b2e87.mokky.dev/favourites/${item.favouriteId}`)
      item.favouriteId = null;
    }
  } catch(err){
    console.log(err)
  }
}

const fetchFavourites = async () => {
  try{
    const {data: favourites} = await axios.get('https://cdfb2d7af63b2e87.mokky.dev/favourites')
    
    items.value = items.value.map((item) => {
      const favourite = favourites.find((favourite) => favourite.item_id === item.id)

      if (!favourite) {
        return item
      }
      return{
        ...item,
        isFavourite: true,
        favouriteId: favourite.id,
      }
    })

  } catch(err) {
    console.log(err)
  }
}

const fetchItems = async () => {
    try{


      const params = {
        sortBy: filters.sortBy,
      }

      if (filters.searchQuerry){
        params.title = `*${filters.searchQuerry}*`;
      }

    const {data} = await axios.get(
      'https://cdfb2d7af63b2e87.mokky.dev/items',
      {
        params
      }
    )
    items.value = data.map(obj => ({
      ...obj,
      isFavourite: false,
      isAdded: false,
      favouriteId: null,
    }));
  }catch (err){
    console.log(err)
  }
}

onMounted(async () =>{
  const localCart = localStorage.getItem('cart');
  cart.value = localCart ?  JSON.parse(localCart) : [];

   await fetchItems();
   await fetchFavourites();

   items.value = items.value.map((item) => ({
   ...item,
   isAdded: cart.value.some((cartItem) => cartItem.id === item.id)
  }));

});

watch(cart, () => {
  items.value = items.value.map((item) =>({
    ...item,
    isAdded: false,
  }))
})


watch(filters, fetchItems);


</script>

<template>
        <div>
        <div class="flex justify-between items-center">
            <h2 class="text-3xl font-bold mb-8">Все кроссовки</h2>
          <div class="flex gap-4">
               <select @change="onChangeSelect"   class="py-2 px-3 border rounded-md outline-none ">
              <option value="name">По названию</option>
              <option value="price">По цене(дешевле)</option>
              <option value="-price">По цене(дороже)</option>
            </select>
            <div class="relative">
              <img
              class="absolute left-4 top-3" 
              src="/search.svg"
              />
              <input
              @change="onChangeSearchInput"
              class="border rounded-md py-2 pl-11 pr-4 outline-none focus:border-gray-500"
              type="text" 
              placeholder="Поиск..."
              />
            </div>
          </div>
        </div>
        <div class="mt-10">
          <CardList :items="items" @add-To-Favourite="addToFavourite" @add-to-cart="onClickAddPlus" />
        </div>
      </div>
</template>