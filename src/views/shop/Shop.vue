<template>
  <div class="shop">
    <TabbarHeader title="店铺" />
    <div class="content">
      <div class="iamge"></div>
      <div class="info">
        <div class="name">
          店铺名称
          <img src="@/assets/dd.webp" alt="上架图片">
        </div>
      </div>
      <van-tabs v-model="active" border class="tabs" color="#fcee34">
        <template v-for="(item, index) in storeData" :key="item.name">
          <van-tab :title="item.name">
            <TabShow :index="index" :foodList="item.data"></TabShow>
          </van-tab>
        </template>
      </van-tabs>
    </div>
    <!--  -->
    <van-action-bar>
      <van-action-bar-icon icon="chat-o" text="客服" dot />
      <van-action-bar-icon icon="cart-o" text="购物车" :badge="shopStore.cartList.length" @click="goCart" />
      <van-action-bar-button type="warning" text="加入购物车" @click="addCart" />
      <van-action-bar-button type="danger" text="立即购买" @click="goBuy" />
    </van-action-bar>
  </div>
</template>

<script setup>
import TabShow from './components/TabShow.vue'

import { ref, reactive, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

import useShopStore from '@/stores/shopSotre.js'


const active = ref(0)
const shopStore = useShopStore()
const router = useRouter()
const storeData = reactive([
  {
    name: "点菜",
    data: {
      content: "点菜",
      items: [
        {
          text: "热销套餐",
          children: [
            {
              pic: "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fwww.cfcy168.com%2FUploadFiles%2F2020%2F2%2F15904074889874037.jpg&refer=http%3A%2F%2Fwww.cfcy168.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=jpeg?sec=1645421933&t=66b58fbba9dce6f6b397e38820de24dc",
              title: "隆江猪脚饭发货很快科比咖啡",
              num: 0,
              price: 25.0,
              id: 0,
              add: true,
            },
            {
              pic: "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fwww.cfcy168.com%2FUploadFiles%2F2020%2F2%2F15904074889874037.jpg&refer=http%3A%2F%2Fwww.cfcy168.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=jpeg?sec=1645421933&t=66b58fbba9dce6f6b397e38820de24dc",
              title: "隆江猪脚饭",
              num: 0,
              price: 25.0,
              id: 1,
              add: true,
            },
          ],
        },
        {
          text: "超级折扣",
          children: [
            {
              pic: "https://img1.baidu.com/it/u=1599947592,1695977044&fm=253&fmt=auto&app=138&f=JPEG?w=640&h=440",
              title: "无骨酸菜鱼+肥牛双拼",
              num: 0,
              price: 25.0,
              id: 5,
              add: true,
            },
            {
              pic: "https://img1.baidu.com/it/u=1599947592,1695977044&fm=253&fmt=auto&app=138&f=JPEG?w=640&h=440",
              title: "香辣水煮鱼+肥牛双拼",
              num: 0,
              price: 25.0,
              id: 6,
              add: true,
            },
          ],
        },
      ],
    },
  },
  {
    name: "评价",
    data: {
      content: "评价",
    },
  },
  {
    name: "商家",
    data: {
      content: "商家",
    },
  },
])

function addCart(type) {
  // 将临时购物车数据赋值给购物车数据
  if (shopStore.temporaryCartList.length === 0) {
    showToast({
      message: '请选择商品加入购物车',
      duration: 1000
    })
    return
  }
  shopStore.cartList = shopStore.temporaryCartList
  type === 'buy' ? goCart() : ''
}

function goCart() {
  router.push({
    path: '/cart'
  })
  shopStore.temporaryCartList = []
}

function goBuy() {
  if (shopStore.cartList.length === 0) {
    showToast({
      message: '请选择商品加入购物车',
      duration: 1000
    })
    return
  }
  addCart('buy')
}

onUnmounted(() => {
  // 组件卸载时清空临时购物车数据
  shopStore.temporaryCartList = []
  console.log('组件卸载')
})


</script>

<style lang="scss" scoped>
.shop {
  height: 100%;
  display: flex;
  flex-flow: column;

  .content {
    flex: 1;
    overflow: auto;

    background-color: #fff;

    .iamge {
      width: 100%;
      height: 150px;
      object-fit: cover;
      background-image: url('@/assets/dd.webp');
      background-size: cover;
    }

    .info {
      padding: 0 25px;
      border-radius: 30px 30px 0 0;
      background-color: #fff;
      margin-top: -30px;

      .name {
        font-size: 20px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: space-between;

        img {
          width: 80px;
          height: 80px;
          border-radius: 10px;
          object-fit: cover;
          margin-top: -10px;
        }
      }
    }

    .tabs {
      margin-top: 20px;
    }
  }
}
</style>