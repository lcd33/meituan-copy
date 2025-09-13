<template>
  <div class="order layout">
    <TabbarHeader title="订单页面"></TabbarHeader>
    <div class="content">
      <van-tabs v-model:active="active" color="#ffc400">
        <van-tab :title="value" v-for="value in tabs" :key="value">
          <template v-for="order in shopStore.orderListEd" :key="order.id"
            v-if="value === '全部' && shopStore.orderListEd.length !== 0">
            <van-card :num="order.num" :price="order.price" :title="order.title"
              thumb="https://fastly.jsdelivr.net/npm/@vant/assets/ipad.jpeg" />
          </template>
          <NoEmpty v-else></NoEmpty>
        </van-tab>
      </van-tabs>
    </div>
    <Footer></Footer>
  </div>
</template>

<script setup>
import Footer from '@/components/Footer.vue';
import NoEmpty from '@/components/NoEmpty.vue';
import { ref } from 'vue';

import useShopStore from '@/stores/shopSotre'
const shopStore = useShopStore()
const active = ref(0)
const tabs = ['全部', '待付款', '已付款', '售后/退款']
</script>

<style lang="scss" scoped>
:deep(.van-tabs) {
  height: 100%;
}
</style>