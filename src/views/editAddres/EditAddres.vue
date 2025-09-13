<template>
  <div class="editAddres">
    <TabbarHeader :title="title" />
    <van-address-edit :area-list="areaList" :show-delete="type === 'edit'" show-set-default show-search-result
      :address-info="initAddressInfo" :area-columns-placeholder="['请选择', '请选择', '请选择']" @save="onSave"
      @delete="onDelete" />
  </div>
</template>

<script setup>

import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import useShopStore from '@/stores/shopSotre';


const route = useRoute()
const router = useRouter()
// 初始化地址信息
const initAddressInfo = ref({})
const shopSotre = useShopStore()
// 地址索引
const addressIndex = ref(0)
// 地址编辑列表
const areaList = {
  province_list: {
    110000: "广东省",
    120000: "浙江省",
  },
  city_list: {
    110100: "广州市",
    110200: "深圳市",
    120100: "杭州市",
    120200: "宁波市",
  },
  county_list: {
    110101: "天河区",
    110102: "海珠区",
    120102: "上城区",
    130102: "下城区",
  }
}
// 地址类型
const type = computed(() => {
  return route.query.type
})
const title = computed(() => {
  return type.value === 'add' ? '添加地址' : '编辑地址'
})
// 
function onSave(addressInfo) {
  if (type.value === 'add') {
    // 新增地址时时候设为默认地址时候，将默认地址设置为false
    if (addressInfo.isDefault) {
      shopSotre.addressList.forEach(item => {
        item.isDefault = false
      })
    }
    console.log(shopSotre.addressList, '11313')
    shopSotre.addressList.push(addressInfo)
    showToast({
      message: '添加成功',
      duration: 1000
    })
  }

  if (type.value === 'edit') {
    shopSotre.addressList[addressIndex.value] = addressInfo
    showToast({
      message: '修改成功',
      duration: 1000
    })
  }
  setTimeout(() => {
    router.back()
  }, 1000)
}
// 删除地址
function onDelete() {
  shopSotre.addressList.splice(addressIndex.value, 1)
  showToast({
    message: '删除成功',
    duration: 1000
  })
  setTimeout(() => {
    router.back()
  }, 1000)
}

// 修改的时候初始化地址
function initAddress() {
  if (type.value !== 'edit') return
  addressIndex.value = Number(route.query.addressIndex)
  initAddressInfo.value = shopSotre.addressList[addressIndex.value]
}
onMounted(() => {
  initAddress()
})
</script>

<style lang="scss" scoped></style>