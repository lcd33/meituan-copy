<template>
  <div class="address">
    <TabbarHeader title="地址列表"></TabbarHeader>
    <van-address-list v-model="chosenAddressId" :list="list" default-tag-text="默认" @add="onAdd" @edit="onEdit" />
  </div>
</template>

<script setup>
import TabbarHeader from '@/components/TabbarHeader.vue';
import { computed, ref } from 'vue'

import useShopStore from '@/stores/shopSotre';
import router from '@/router';

const shopStore = useShopStore()
const list = computed(() => {
  const list = shopStore.addressList.map(item => {
    return {
      ...item,
      address: item.province + item.city + item.county
    }
  })
  return list
})
const chosenAddressId = ref(0)

function onAdd() {
  router.push({
    path: '/editAddres',
    query: {
      type: 'add'
    }
  })
}

function onEdit(item, index) {
  router.push({
    path: '/editAddres',
    query: {
      type: 'edit',
      addressIndex: index
    }
  })
}
</script>

<style lang="scss" scoped>
:deep(.van-button--primary) {
  background-color: #ffc400;
  border-color: #ffc400;
}

:deep(.van-tag--primary) {
  background-color: #e42806;
}

:deep(.van-radio__icon) {
  display: none;
}
</style>