<template>
  <div class="item" @click="goShop">
    <img src="@/assets/dd.webp" alt="商品图片" >
    <div class="right">
      <div class="name">{{ data.name }}</div>
      <div class="description">{{ data.description }}</div>
      <div class="price-container"><span>{{ data.price }}</span>  元</div>
      <div class="label">
        <template v-for="(item,index) in data.label" :key="index">
          <span>{{ item }}</span>
        </template>
      </div>
      </div>
  </div>
</template>

<script setup> 
import { useRouter } from 'vue-router'

const router = useRouter()
const props = defineProps({
  data:{
    type:Object,
    default:()=>({})
  }
})

function goShop(){
  router.push('/shop')
}
</script>

<style lang="scss" scoped>
.item{
  &:last-child{
    margin-bottom: 0;
  }
  display: flex;
  font-size: 12px;
  margin-bottom: 10px;
  img{
    width: 120px;
    height: 120px;
    border-radius: 8px;
    object-fit: cover;
    margin-right: 10px;
  }

  .right{
    display: flex;
    flex-flow: column;
    justify-content: space-between;
    .name{
      font-size: 18px;
      font-weight: 700;
    }
    .price-container{
      span{
        color: red;
        font-size: 16px;
      }
    }
    .label{
      span{
        background-color: #ffc400;
        border-radius: 2px;
        padding: 2px 4px;
        margin-right: 3px;
      }
      span:last-child{
        margin-right: 0;
      }
    }
  }
}
</style>