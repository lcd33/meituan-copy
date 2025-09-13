<template>
  <div class="nav-list">
    <template v-for="item in dataList" :key="item.id">
      <NavListItem :data="item"></NavListItem>
    </template>
    
  </div>
</template>

<script setup> 
import NavListItem from './NavListItem.vue';

const props = defineProps({
  dataList:{
    type:Array,
    default:()=>([])
  }
})
</script>

<style lang="scss" scoped>

</style>