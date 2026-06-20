<template>
  <view class="login-container">
    <!-- 顶部厦门大学特色背景 -->
    <view class="xmu-header">
      <image class="xmu-logo" src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNMjUgMzAgQzI1IDIwIDM1IDEwIDQ1IDEwIEM1NSAxMCA2NSAyMCA2NSAzMCBDNjUgNDAgNTUgNTAgNDUgNTAgQzM1IDUwIDI1IDQwIDI1IDMwIFoiIGZpbGw9IiMwMzUzOTgiLz48cGF0aCBkPSJNNDUgMTAgTDQ1IDkwIiBzdHJva2U9IiMzODcxZDQiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC41Ii8+PHBhdGggZD0iTTEwIDQ1IEw5MCA0NSIgc3Ryb2tlPSIjMzg3MWQ0IiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNSIvPjxwYXRoIGQ9Ik0yNSAxMCBMMjc1IDUwIiBzdHJva2U9IiMzODcxZDQiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC41Ii8+PHBhdGggZD0iTTI3NSAxMCBMMjUgNTAiIHN0cm9rZT0iIzM4NzFkNCIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjUiLz48cGF0aCBkPSJNMTAgMTAgTDUwIDUwIiBzdHJva2U9IiMzODcxZDQiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC41Ii8+PHBhdGggZD0iTTkwIDEwIEw1MCA1MCIgc3Ryb2tlPSIjMzg3MWQ0IiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNSIvPjxwYXRoIGQ9Ik0xMCA5MCBMMjUgNzAgQzUwIDk1IDc1IDcwIDkwIDkwIHoiIHN0cm9rZT0iIzM4NzFkNCIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjUiLz48cGF0aCBkPSJNMzAgMzAgTDQ1IDU1IEw2MCAzMCIgc3Ryb2tlPSIjMzg3MWQ0IiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuNSIvPjwvc3ZnPg==" mode="aspectFit"></image>
    </view>
    
    <!-- 应用Logo和名称 -->
    <view class="logo-container">
      <image class="logo" src="/static/logo.png" mode="aspectFit"></image>
      <text class="app-name">农行厦大掌银</text>
      <text class="xmu-motto">自强不息，止于至善</text>
    </view>
    
    <!-- 登录表单 -->
    <view class="form-container">
      <view class="input-item">
        <text class="input-label">用户名</text>
        <input class="input-field" v-model="username" placeholder="请输入用户名" type="text" />
      </view>
      
      <view class="input-item">
        <text class="input-label">学号</text>
        <input class="input-field" v-model="studentId" placeholder="请输入学号" type="text" />
      </view>
      
      <view class="input-item">
        <text class="input-label">年级</text>
        <input class="input-field" v-model="grade" placeholder="例如：2023" type="number" />
      </view>
      
      <view class="input-item">
        <text class="input-label">密码</text>
        <input class="input-field" v-model="password" placeholder="请输入密码" type="password" />
      </view>
      
      <button class="login-btn" @click="login">登录</button>
      
      <view class="options">
        <text class="option" @click="forgotPassword">忘记密码?</text>
        <text class="option" @click="register">注册账号</text>
      </view>
    </view>
    
    <!-- 底部信息 -->
    <view class="footer">
      <text class="footer-text">中国农业银行·厦门大学专属服务</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      studentId: '',
      grade: '',
      password: ''
    }
  },
  onLoad() {
    console.log('登录页面加载成功')
  },
  methods: {
    login() {
      if (!this.username || !this.studentId || !this.grade || !this.password) {
        uni.showToast({
          title: '请填写所有必填字段',
          icon: 'none'
        })
        return
      }
      
      // 模拟登录成功并跳转到首页
      uni.showToast({
        title: '登录成功',
        icon: 'success'
      })
      
      // 保存用户信息到本地存储
      const userInfo = {
        name: this.username,
        studentId: this.studentId,
        grade: this.grade
      }
      uni.setStorageSync('userInfo', JSON.stringify(userInfo))
      
      setTimeout(() => {
        try {
          uni.navigateTo({
            url: '/pages/index/hobbySelect'
          })
        } catch (e) {
          console.error('跳转失败:', e)
          // 如果跳转失败，显示提示信息并跳转到首页
          uni.showToast({
            title: '跳转失败，将返回首页',
            icon: 'none'
          })
          setTimeout(() => {
            uni.switchTab({
              url: '/pages/home/home'
            })
          }, 1500)
        }
      }, 1500)
    },
    
    forgotPassword() {
      uni.showToast({
        title: '忘记密码功能开发中',
        icon: 'none'
      })
    },
    
    register() {
      uni.showToast({
        title: '注册功能开发中',
        icon: 'none'
      })
    }
  }
}
</script>

<style>
/* 基础样式 */
.login-container {
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  background-color: #f0f2f5;
  position: relative;
  overflow: hidden;
}

/* 厦门大学特色头部 */
.xmu-header {
  width: 100%;
  height: 160rpx;
  background: linear-gradient(135deg, #003468, #1e88e5);
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.xmu-header::after {
  content: '';
  position: absolute;
  bottom: -30rpx;
  left: 0;
  width: 100%;
  height: 60rpx;
  background: #f0f2f5;
  border-radius: 50% 50% 0 0;
}

.xmu-logo {
  width: 80rpx;
  height: 80rpx;
  position: relative;
  z-index: 10;
  background-color: white;
  border-radius: 50%;
  padding: 6rpx;
}

/* Logo区域 */
.logo-container {
  margin-top: 20rpx;
  text-align: center;
  padding: 0 20rpx;
}

.logo {
  width: 100rpx;
  height: 100rpx;
  margin-bottom: 8rpx;
}

.app-name {
  font-size: 34rpx;
  font-weight: bold;
  color: #003468;
  margin-bottom: 3rpx;
  display: block;
}

.xmu-motto {
  font-size: 20rpx;
  color: #1e88e5;
  font-style: italic;
}

/* 表单区域 */
.form-container {
  width: 96%;
  max-width: 600rpx;
  margin-top: 10rpx;
  background-color: white;
  padding: 18rpx;
  border-radius: 20rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
}

.input-item {
  margin-bottom: 22rpx;
}

.input-label {
  display: block;
  font-size: 24rpx;
  color: #003468;
  margin-bottom: 6rpx;
  font-weight: 500;
}

.input-field {
  width: 100%;
  height: 76rpx;
  background-color: #fafafa;
  border-radius: 12rpx;
  padding: 0 22rpx;
  box-sizing: border-box;
  border: 1px solid #e0e0e0;
  font-size: 28rpx;
  transition: all 0.3s;
}

.input-field:focus {
  border-color: #1e88e5;
  background-color: white;
}

.login-btn {
  width: 100%;
  height: 84rpx;
  background: linear-gradient(135deg, #003468, #1e88e5);
  color: #fff;
  font-size: 32rpx;
  border-radius: 12rpx;
  margin-bottom: 20rpx;
  border: none;
  box-shadow: 0 6rpx 20rpx rgba(30, 136, 229, 0.3);
}

.options {
  display: flex;
  justify-content: space-between;
  font-size: 24rpx;
  color: #1e88e5;
}

.option {
  padding: 8rpx 0;
}

/* 底部信息 */
.footer {
  margin-top: 10rpx;
  padding: 15rpx 0;
  text-align: center;
}

.footer-text {
  font-size: 20rpx;
  color: #999;
}
</style>