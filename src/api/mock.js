import Mock from "mockjs";

Mock.mock('/api/login', {
  code: 200,
  msg: '登录成功',
  token: '123456'
})