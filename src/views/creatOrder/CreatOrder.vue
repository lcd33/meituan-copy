<template>
  <div class="creat-order layout">
    <TabbarHeader title="生成订单"></TabbarHeader>
    <Address></Address>
    <div class="content">
      <template v-for="item in shopStore.orderList" :key="item.id">
        <van-card :num="item.num" :price="item.price" :title="item.title" thumb="@/assets/dd.webp" />
      </template>
    </div>
    <OrderFooter></OrderFooter>
  </div>
</template>

<script setup>
import Address from './components/Address.vue'
import OrderFooter from './components/OrderFooter.vue'
import useShopStore from '@/stores/shopSotre.js'
const shopStore = useShopStore()
</script>

<style lang="scss" scoped></style>