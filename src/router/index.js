import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    name: 'home',
    path: '/home',
    component: () => import('@/views/home/Home.vue')

  },
  {
    name: 'order',
    path: '/order',
    component: () => import('@/views/order/Order.vue'),
    meta: {
      isAuth: true
    }
  },
  {
    name: 'cart',
    path: '/cart',
    component: () => import('@/views/cart/Cart.vue'),
    meta: {
      isAuth: true
    }
  },
  {
    name: 'mine',
    path: '/mine',
    component: () => import('@/views/mine/Mine.vue'),
    meta: {
      isAuth: true
    }
  },
  {
    name: 'shop',
    path: '/shop',
    component: () => import('@/views/shop/Shop.vue'),
  },
  {
    name: 'creatOrder',
    path: '/creatOrder',
    component: () => import('@/views/creatOrder/CreatOrder.vue'),
    meta: {
      isAuth: true
    }
  },
  {
    name: 'address',
    path: '/address',
    component: () => import('@/views/addres/Address.vue'),
    meta: {
      isAuth: true
    }
  },
  {
    name: 'editAddres',
    path: '/editAddres',
    component: () => import('@/views/editAddres/EditAddres.vue'),
    meta: {
      isAuth: true
    }
  },
  {
    name: 'userInfoEdit',
    path: '/userInfoEdit',
    component: () => import('@/views/userInfoEdit/UserInfoEdit.vue'),
    meta: {
      isAuth: true
    }
  },
  {
    name: 'register',
    path: '/register',
    component: () => import('@/views/register/Register.vue')
  },
  {
    name: 'login',
    path: '/login',
    component: () => import('@/views/login/Login.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes
})

// 路由守卫
router.beforeEach((to, from) => {

  if (to.meta.isAuth) {
    const token = localStorage.getItem('token')
    if (!token) {
      showToast({
        message: '请先登录',
        duration: 1000
      })
      return '/login'
    }
  }
  return true

})


export default router
