<template>
  <div class="home layout">
    <div class="content">
      <!-- 头部 -->
      <div class="header">
        <div class="title">外卖</div>
        <div class="adress">
          <van-icon name="location-o" />
          <span>湖南科技大学</span>
          <van-icon name="arrow" />
        </div>
      </div>
      <!-- 主要内容 -->
       <div class="main">
          <div class="main-bg">
            <div class="search1">
              <input type="text"  />
              <div class="search-text"> 搜索</div>
            </div>

            <div class="sort">
              <div class="big-sort">
                <div v-for="item in bigSortInfo" :key="item.name">
                  <svg class="icon" aria-hidden="true" >
                      <use xlink:href="#icon-bianji"></use>
                  </svg>
                  {{ item.name }}
                </div>
              </div>
              <div class="smll-sort">
                 <div v-for="item in 10" :key="item">
                    <svg class="icon" aria-hidden="true" >
                        <use xlink:href="#icon-bianji"></use>
                    </svg>
                    美团
                  </div> 
              </div>
            </div>
          </div>
       </div>
       <!-- tabs -->
        <van-tabs v-model:active="active" class="nav-tabs">
          <template v-for="item in tabsInfo" :key="item.id">
            <van-tab :title="item.tab">
              <NavList :dataList="item.data"></NavList>
            </van-tab>
          </template>
        </van-tabs>
    </div>
    <Footer></Footer>
  </div>
</template>

<script setup> 
import Footer from '@/components/Footer.vue';
import NavList from './components/NavList.vue';


import { ref } from 'vue'
import { Tab } from 'vant';

const active = ref(0)

// 分类数据
const bigSortInfo = [
  {
    Icon: 'icon-bianji',
    name: '美食'
  },
  {
    Icon: 'icon-bianji',
    name: '甜点饮品'
  },
  {
    Icon: 'icon-bianji',
    name: '超市便利'
  },
  {
    Icon: 'icon-bianji',
    name: '生鲜果蔬'
  },
  {
    Icon: 'icon-bianji',
    name: '买药'
  },
]

// tabs数据
const tabsInfo = [
  { 
    id: 1,
    tab:'推荐',
    data:[
      { id: 1, name: '美团外卖',label:['很好吃','很便宜'] ,price:20,description:'双人套餐'},
      { id: 2, name: '饿了么', label:['很好吃','很便宜'] ,price:30,description:'双人套餐' },
      { id: 3, name: '百度外卖', label:['很好吃','很便宜'] ,price:40,description:'双人套餐' },
      { id: 4, name: '美团外卖', label:['很好吃','很便宜'] ,price:50,description:'双人套餐' },
      { id: 5, name: '饿了么', label:['很好吃','很便宜'] ,price:60,description:'双人套餐' },
      { id: 6, name: '百度外卖', label:['很好吃','很便宜'] ,price:70,description:'双人套餐' }
    ]
  },
  { 
    id: 2,
    tab:'美食',
    data:[
      { id: 1, name: '美团外卖1111',label:['很好吃','很便宜'] ,price:20,description:'双人套餐'},
      { id: 2, name: '饿了么111', label:['很好吃','很便宜'] ,price:30,description:'双人套餐' },
      { id: 3, name: '百度外卖111', label:['很好吃','很便宜'] ,price:40,description:'双人套餐' },
      { id: 4, name: '美团外卖111', label:['很好吃','很便宜'] ,price:50,description:'双人套餐' },
      { id: 5, name: '饿了么', label:['很好吃','很便宜'] ,price:60,description:'双人套餐' },
      { id: 6, name: '百度外卖', label:['很好吃','很便宜'] ,price:70,description:'双人套餐' }
    ]
  },
  { 
    id: 3,
    tab:'甜点饮品',
    data:[
      { id: 1, name: '美团外卖',label:['很好吃','很便宜'] ,price:20,description:'双人套餐'},
      { id: 2, name: '饿了么', label:['很好吃','很便宜'] ,price:30,description:'双人套餐' },
      { id: 3, name: '百度外卖', label:['很好吃','很便宜'] ,price:40,description:'双人套餐' },
      { id: 4, name: '美团外卖', label:['很好吃','很便宜'] ,price:50,description:'双人套餐' },
      { id: 5, name: '饿了么', label:['很好吃','很便宜'] ,price:60,description:'双人套餐' },
      { id: 6, name: '百度外卖', label:['很好吃','很便宜'] ,price:70,description:'双人套餐' }  
    ]
  },
  { 
    id: 4,
    tab:'甜点饮品',
    data:[
      { id: 1, name: '美团外卖',label:['很好吃','很便宜'] ,price:20,description:'双人套餐'},
      { id: 2, name: '饿了么', label:['很好吃','很便宜'] ,price:30,description:'双人套餐' },
      { id: 3, name: '百度外卖', label:['很好吃','很便宜'] ,price:40,description:'双人套餐' },
      { id: 4, name: '美团外卖', label:['很好吃','很便宜'] ,price:50,description:'双人套餐' },
      { id: 5, name: '饿了么', label:['很好吃','很便宜'] ,price:60,description:'双人套餐' },
      { id: 6, name: '百度外卖', label:['很好吃','很便宜'] ,price:70,description:'双人套餐' }  
    ]
  }
]

</script>

<style lang="scss" scoped>
.home{
  .content{
    // 头部
    .header{
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 15px;
      background-image: linear-gradient(to bottom, #ffc400, #fff);

      .title{
        font-size: 25px;
        font-weight: bold;
      }

      .adress{
        font-size: 15px;
        span{
          margin: 0 3px;
        }
      }
    }
    // 主要内容
    .main{
      margin-top: -20px;
      .main-bg{
        padding: 10px 20px 0 20px;
        background-image: linear-gradient(to bottom, #fff, #f5f5f5);
        border-radius: 30px 30px 0 0;
        position: relative;
        .search1{
          position: relative;
          input{
            border-radius: 30px;
            border: 1px solid #ffc400;
            width: 100%;
            // font-size: 15px;
            height: 30px;
          }

          .search-text{
            position: absolute;
            font-size: 15px;
            right: -6px;
            top: 4px;
            background-color: #ffc400;
            height: 32px;
            width: 50px;
            text-align: center;
            line-height: 32px;
            border-radius: 20px;
          }
        }
        
        // 分类
        .sort{
          display: flex;
          flex-flow: column;
          .big-sort{
            display: flex;
            justify-content: center;
            font-size: 14px;
            margin-bottom: 10px;
            div{
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
              width: 20%;
              .icon{
                width: 60px;
                height: 60px;
                margin-bottom: 5px;
              }
            }
          }

          .smll-sort{
            display: flex;
            flex-wrap: wrap;
            font-size: 12px;
            div{
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
              width: 20%;
              margin-top: 10px;
              .icon{
                width: 40px;
                height: 40px;
                margin-bottom: 5px;
              }
            }
          }
        }
      } 
    }
    // 导航
    .nav-tabs{
      padding: 10px 20px;
      
      :deep(.van-tabs__nav){
        border-radius: 10px;
      }
    }
  }
}
</style>