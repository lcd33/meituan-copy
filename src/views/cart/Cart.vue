<template>
  <div class="cart layout">
    <TabbarHeader title="购物车" :isEdit="true" :changeDeleChecked="changeDeleChecked"></TabbarHeader>
    <div class="content">
      <NoEmpty v-if="cartListLength === 0"></NoEmpty>
      <ProductList v-else :cartList="shopStore.cartList" @changeChecked="changeChecked"></ProductList>

      <div v-if="cartListLength !== 0">
        <van-submit-bar v-if="shopStore.isEdit" :price="allprice" button-text="提交订单" @submit="onSubmit"
          class="submit-bar" button-color="#ffc400">
          <van-checkbox v-model="checked" @click="checkAll">全选</van-checkbox>
        </van-submit-bar>
        <div class="buy" v-else>
          <van-checkbox v-model="editChecked" @click="deleteCheckAll" class="check-all">全选</van-checkbox>
          <button class="delete" @click="deleteShop">删除</button>
        </div>
      </div>
    </div>
    <Footer></Footer>
  </div>
</template>

<script setup>
import Footer from '@/components/Footer.vue';
import NoEmpty from '@/components/NoEmpty.vue';
import ProductList from './components/ProductList.vue'

import { useRouter } from 'vue-router';

import useShopStore from '@/stores/shopSotre';
import { computed, ref } from 'vue';

const shopStore = useShopStore()
const router = useRouter()

const cartListLength = computed(() => {
  return shopStore.cartList.length
})

const checked = ref(false)
const editChecked = ref(false)

const selectedList = computed(() => {
  return shopStore.cartList.filter(item => {
    return shopStore.checked.includes(item.id)
  })
})
// 计算总价
const allprice = computed(() => {
  let price = 0
  selectedList.value.forEach(item => {
    price += item.price * item.num
  })
  return price * 100
})


function checkAllSelcet(checked) {
  if (shopStore.checked.length !== shopStore.cartList.length) {
    checked.value = true
    shopStore.checked = shopStore.cartList.map(item => item.id)
  } else {
    shopStore.checked = []
    checked.value = false
  }
}
// 全选/取消全选
function checkAll() {
  checkAllSelcet(checked)
}
// 删除选中
function deleteCheckAll() {
  checkAllSelcet(editChecked)
}

// 修改全选状态
function changeChecked(ischecked) {
  checked.value = ischecked
}

// 删除选中为false
function changeDeleChecked() {
  editChecked.value = false
}

// 删除选中商品
function deleteShop() {
  shopStore.cartList = shopStore.cartList.filter(item => {
    return !shopStore.checked.includes(item.id)
  })
  if (cartListLength.value === 0) {
    shopStore.editState = true
  }
}

// 提交订单
function onSubmit() {
  if (selectedList.value.length === 0) {
    showToast('请选择商品')
    return
  }
  router.push('/creatOrder')
  shopStore.orderList = selectedList.value
}
</script>

<style lang="scss" scoped>
.submit-bar {
  bottom: 45px;
}

.buy {
  box-sizing: border-box;
  height: 50px;
  padding: 0 16px;
  background-color: #fff;
  position: absolute;
  bottom: 45px;
  width: 100vw;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;

  .delete {
    width: 84px;
    height: 40px;
    padding: 0 16px;
    background-color: #ffc400;
    border-radius: 21px;
    color: #fff;
    font-size: 16px;
    border: none;
    text-align: center;
    line-height: 40px;
  }

  .check-all {
    font-size: 14px;
  }
}
</style>