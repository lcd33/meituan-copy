import { defineStore } from 'pinia'
import { ref } from 'vue'

const useShopStore = defineStore('shop', () => {

  const temporaryCartList = ref([])

  const cartList = ref([])

  const checked = ref([])

  const isEdit = ref(true) //是否为编辑  

  const editState = ref(true)  // 编辑状态

  const orderList = ref([]) // 订单列表

  const orderListEd = ref([]) // 最终完成订单数量

  const addressList = ref([{
    id: 1001,
    name: 'jason',
    tel: '15874859686',
    province: '广东省',
    city: '深圳市',
    county: '南山区',
    addressDetail: '深圳湾',
    isDefault: true,
    areaCode: '110101',
  },
  {
    id: 1002,
    name: 'allen',
    tel: '15874859685',
    province: '湖北省',
    city: '武汉市',
    county: '武昌区',
    addressDetail: '黄鹤楼',
    isDefault: false,
    areaCode: '110101',
  },]) // 地址列表

  function initAddress() {
    let address
    addressList.value.forEach(item => {
      if (item.isDefault) {
        address = item
      }
    })
    return address
  }
  return {
    cartList,
    temporaryCartList,
    checked,
    isEdit,
    editState,
    orderList,
    initAddress,
    orderListEd,
    addressList
  }
})

export default useShopStore