<template>
  <div class="login layout">
    <TabbarHeader title="登录" />
    <div class="imag">
      <img src="@/assets/dd.webp">
    </div>
    <div class="content">
      <van-form @submit="onSubmit">
        <van-cell-group inset>
          <van-field v-model="username" name="username" label="用户名" placeholder="用户名"
            :rules="[{ required: true, message: '请填写用户名' }]" />
          <van-field v-model="password" type="password" name="password" label="密码" placeholder="密码"
            :rules="[{ required: true, message: '请填写密码' }]" />
        </van-cell-group>
        <div class="btn">
          <van-button round block type="primary" native-type="submit" class="login-btn">
            提交
          </van-button>
          <!-- 阻止表单的默认提交行为 -->
          <van-button round block type="primary" native-type="submit" class="login-btn" @click.prevent="toRegister">
            去注册
          </van-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from '@/api/index'
const router = useRouter()
const username = ref('')
const password = ref('')

function toRegister() {
  router.push('/register')
}

async function onSubmit(loginInfo) {
  console.log(loginInfo)
  localStorage.setItem('token', '123')
  const res = await axios.get('/api/login')
  console.log(res, 'erers')
  showToast({
    message: '登录成功',
    duration: 1000
  })
  setTimeout(() => {
    router.push('/home')
  }, 1000)
}
</script>

<style lang="scss" scoped>
.login {
  .imag {
    width: 100%;
    height: 40%;
    display: flex;
    justify-content: center;
    align-items: center;

    img {
      width: 80%;
      height: 80%;
      object-fit: cover;
    }
  }
}

.btn {
  padding: 0 10px;

  .login-btn {
    margin-top: 16px;

  }
}


:deep(.van-button--primary) {
  background-color: #ffc400;
  border: 1px solid #ffc400;
}
</style>