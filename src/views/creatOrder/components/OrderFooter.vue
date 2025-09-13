<template>
  <div class="order-footer">
    <div class="price-container">
      <div>商品金额</div>
      <div class="price">￥{{ allprice }}</div>
    </div>
    <div class="btn" @click="creatOrder">
      生成订单
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router'
import useShopStore from '@/stores/shopSotre';


const router = useRouter()
const shopStore = useShopStore()

const allprice = computed(() => {
  let price = 0
  shopStore.orderList.forEach(item => {
    price += item.price * item.num
  })
  return price
})
function creatOrder() {
  showDialog({ message: '创建订单成功' }).then(() => {
    router.push('/order')
  });
  // 将购买的商品从购物车中删除
  shopStore.cartList = shopStore.cartList.filter(item => {
    return !shopStore.checked.includes(item.id)
  })
  shopStore.orderListEd = [...shopStore.orderListEd, ...shopStore.orderList]
  console.log(shopStore.orderList, '1111')
}

</script>

<style lang="scss" scoped>
.order-footer {
  height: 80px;
  background-color: #fff;
  align-items: center;
  padding: 10px;

  .price-container {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    margin-bottom: 10px;

    .price {
      font-size: 16px;
      color: #ff4444;
    }
  }

  .btn {
    height: 50px;
    width: 100%;
    line-height: 50px;
    text-align: center;
    background-color: #fbbc00;
    color: #fff;
    border-radius: 5px;
    font-size: 16px;
  }
}
</style>