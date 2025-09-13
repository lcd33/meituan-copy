<template>
  <div class="food-item">
    <van-checkbox :name="shopInfo.id" ></van-checkbox>
    <img src="@/assets/dd.webp">
    <div class="left">
      <div class="name">{{ shopInfo.title }}</div>
      <div class="num">
        <van-stepper v-model="shopInfo.num" v-if="!shopInfo.add" :name="shopInfo.id" @change="changeNum" />
      </div>
    </div>
    <div class="right">
      <span class="price">￥{{ shopInfo.price }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const props = defineProps({
  shopInfo: {
    type: Object,
    default: () => ({})
  },
  changeNum: {
    type: Function,
    default: () => { }
  }
})

const num = ref(0)


</script>

<style lang="scss" scoped>
.food-item {
  display: flex;
  height: 70px;
  margin-top: 5px;
  padding: 0 5px;


  img {
    width: 60px;
    height: 70px;
    object-fit: cover;
    margin-left: 10px;
    margin-right: 10px;
  }

  .left {
    flex: 1;
    display: flex;
    flex-flow: column;
    justify-content: space-between;
    margin-right: 5px;

    .name {
      font-size: 14px;
    }

    .num {
      display: flex;
      align-items: center;

      .icon {
        font-size: 20px;
        margin-left: 5px;
        color: red;
      }
    }
  }

  .right {
    margin-right: 5px;

    .price {
      color: red;
      font-size: 18px;
      font-weight: 700;
    }
  }
}
</style>