<template>
  <div class="address" @click="goAddress">
    <div class="left">
      <van-icon name="contact-o" class="icon" />
      <div class="info">
        <div class="name">姓名：{{ address.name }}</div>
        <div class="phone">电话：{{ address.tel }}</div>
      </div>
    </div>
    <div class="right">
      <van-icon name="arrow" />
    </div>
  </div>
</template>

<script setup>
import useShopStore from '@/stores/shopSotre'
const shopStore = useShopStore()
const address = shopStore.initAddress()
import { useRouter } from 'vue-router'
const router = useRouter()
function goAddress() {
  router.push({
    path: '/address'
  })
}
</script>

<style lang="scss" scoped>
.address {
  display: flex;
  background-color: #fff;
  padding: 15px 10px;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px dashed #4a4747;

  .left {
    font-size: 16px;
    display: flex;
    align-items: center;

    .icon {
      font-size: 20px;
      margin-right: 10px;
    }
  }

  .right {
    font-size: 16px;
    color: #999;
  }
}
</style>