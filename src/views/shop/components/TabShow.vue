<template>
  <div class="tab-show" v-if="index === 0">
    <van-tree-select v-model:main-active-index="activeIndex" :items="treeItems" color="#red"
      @click-nav="handleClickNav">
      <template #content>
        <FoodItem v-for="item in foodItems" :key="item.title" :shopInfo="item" :addFood="addFood"
          :changeNum="changeNum">
        </FoodItem>
      </template>
    </van-tree-select>
  </div>

  <div v-else>
    {{ foodList.content }}
  </div>
</template>

<script setup>
import { onMounted, ref, toRefs } from 'vue'
import useShopStore from '@/stores/shopSotre.js'

const shopStore = useShopStore()
import FoodItem from './FoodItem.vue'

const props = defineProps({
  foodList: {
    type: Object,
    default: () => ({})
  },
  index: {
    type: Number,
    default: 0
  }
})

const activeIndex = ref(0)
const { items: treeItems } = toRefs(props.foodList)
const foodItems = ref(treeItems?.value[0].children || [])

function handleClickNav() {
  foodItems.value = treeItems.value[activeIndex.value].children
}

// 添加商品
function addFood(shopInfo) {
  foodItems.value.forEach(item => {
    if (item.id === shopInfo.id) {
      item.add = false
      item.num = 1
      // 临时存储
      shopStore.temporaryCartList.push(shopInfo)

    }
  })

}
// 改变商品数量
function changeNum(value, detail) {
  foodItems.value.forEach(item => {
    if (item.id === detail.name) {
      item.num = value
    }
  })

}

function init() {
  shopStore.temporaryCartList = [...shopStore.cartList]
}

onMounted(() => {
  init()
})
</script>

<style lang="scss" scoped>
::v-deep(.van-sidebar-item--select:before) {
  /* 这里可以添加具体样式 */
  background-color: rgb(236, 34, 8);
}
</style>