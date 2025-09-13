<template>
  <div class="mine layout">
    <TabbarHeader title="我的" />
    <div class="content">
      <div class="card-container">
        <!-- 用户信息 -->
        <div class="info">
          <div class="avatar">
            <img src="@/assets/dd.webp">
          </div>
          <div class="left">
            <div class="name">
              姓名：{{ userInfo.name }}
            </div>
            <div class="desc">
              个性签名：{{ userInfo.dec }}
            </div>
          </div>
        </div>
      </div>
      <!-- 选这款 -->
      <div class="select" v-for="item in selectList" @click="handleClick(item)">
        <div class="select-item">
          <div class="title">
            {{ item.title }}
          </div>
          <van-icon name="arrow" />
        </div>
      </div>
    </div>
    <Footer></Footer>
  </div>
</template>

<script setup>
import Footer from '@/components/Footer.vue';
import { useRouter } from 'vue-router';

const router = useRouter()
const selectList = [
  {
    title: '我的订单',
    path: '/order'
  },
  {
    title: '地址管理',
    path: '/address'
  },
  {
    title: '账号管理',
    path: '/userInfoEdit'
  }
]
const userInfo = {
  name: 'xiaohe',
  dec: '我是一个dasb'
}
function handleClick(item) {
  router.push(item.path)
}
</script>

<style lang="scss" scoped>
.mine {
  .content {
    background-color: #f5f5f5;
    padding: 10px;

    .card-container {
      padding: 20px 10px;
      border-radius: 10px;
      background: linear-gradient(to right, #ffbf00, #cdbf49);
      margin-bottom: 20px;

      .info {
        display: flex;

        .avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;

          img {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            object-fit: cover;
          }
        }

        .left {
          flex: 1;
          margin-left: 10px;
          font-size: 16px;
          color: #fff;
          display: flex;
          flex-flow: column;
          justify-content: space-between;
        }
      }
    }

    .select {
      padding: 8px 10px;
      background-color: #fff;
      font-size: 16px;

      .select-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-radius: 10px;
      }
    }
  }
}
</style>