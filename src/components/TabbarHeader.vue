<template>
  <div class="tabbar-header">
    <van-icon name="arrow-left" class="icon" @click="goBack" />
    <div class="title">{{ title }}</div>
    <div class="right" v-if="isEdit" @click="handleEdit">{{ shopStore.editState ? '编辑' : '完成' }}</div>
  </div>
</template>

<script setup>

import { useRouter } from 'vue-router'
import useShopStore from '@/stores/shopSotre'


const router = useRouter()
const shopStore = useShopStore()
const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  isEdit: {
    type: Boolean,
    default: false
  },
  changeDeleChecked: {
    type: Function,
    default: () => { }
  }
})


function goBack() {
  router.back()
}

function handleEdit() {
  // 正确修改ref类型的状态
  if (shopStore.cartList.length === 0) {
    showToast('购物车没有商品')
    return
  }
  shopStore.isEdit = !shopStore.isEdit
  shopStore.checked = []
  props.changeDeleChecked()
  shopStore.editState = !shopStore.editState
  console.log('编辑状态已切换:', shopStore.isEdit)
}
</script>

<style lang="scss" scoped>
.tabbar-header {
  height: 40px;
  line-height: 40px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding: 0 10px;
  position: relative;
  justify-content: space-between;
  background-color: #fff;

  .icon {
    font-size: 20px;

  }

  .title {
    font-size: 20px;
    text-align: center;
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    height: 100%;
    width: 120px;
    margin: auto;
    /* 不响应点击事件 */
  }

  .right {
    font-size: 16px;
    color: #666;
    cursor: pointer;
  }

}
</style>