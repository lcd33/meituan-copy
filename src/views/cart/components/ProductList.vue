<template>
  <div class="product-list">
    <div class="product-container">
      <van-checkbox-group v-model="shopStore.checked" ref="checkboxGroup" @change="changeChecked">
        <template v-for="item in cartList" :key="item.id">
          <ProductItem :shop-info="item" :changeNum="changeNum"></ProductItem>
        </template>
      </van-checkbox-group>
    </div>
  </div>
</template>

<script setup>
import ProductItem from '@/components/ProductItem.vue'
import useShopStore from '@/stores/shopSotre.js'
import { onMounted, ref } from 'vue'

const emit = defineEmits(['changeChecked'])
const props = defineProps({
  cartList: {
    type: Array,
    default: () => ([])
  }
})
const shopStore = useShopStore()

// 修改商品数量
function changeNum(value, datail) {
  shopStore.cartList.forEach(item => {
    if (item.id === datail.id) {
      item.num = value
    }
  })
}

// 全选
function allChecke() {
  shopStore.checked = shopStore.cartList.map(item => item.id)
}

// 全选/取消全选
function changeChecked(checkedArray) {
  let checked = false
  if (checkedArray.length === shopStore.cartList.length) {
    checked = true
  } else {
    checked = false
  }
  emit('changeChecked', checked)
}

onMounted(() => {
  allChecke()
})
</script>

<style lang="scss" scoped>
.product-list {
  height: 100%;
  background-color: #f5f5f5;
  padding: 10px 20px;

  .product-container {
    padding: 10px 5px;
    background-color: #fff;
    border-radius: 10px;
  }
}
</style>