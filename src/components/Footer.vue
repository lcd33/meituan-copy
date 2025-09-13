<template>
  <div class="footer">
    <template v-for="item in tabs" :key="item.name">
      <div class="tab">
        <router-link :to="item.path" class="tab-item">
            <van-icon :name="item.icon" :size="30"/>
            {{ item.name }}
          </router-link>
      </div>
    </template>

  </div>
</template>

<script setup> 
  const tabs = [
    { name: '首页', icon: 'wap-home-o', path: '/home' },
    { name: '订单', icon: 'coupon-o', path: '/order' },
    { name: '购物车', icon: 'shopping-cart-o', path: '/cart' },
    { name: '我的', icon: 'manager-o', path: '/mine' }
  ]
</script>

<style lang="scss" scoped>
.footer{
  height: 40px;
  border-top: 1px solid #eee;
  display: flex;
  .tab{
    flex: 1;
    .tab-item{
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-size: 12px;
      color: #666;
      &.router-link-active{
        color: #ff385c;
      }
    }
  }
}
</style>