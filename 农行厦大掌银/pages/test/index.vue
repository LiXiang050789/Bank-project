<template>
  <view class="container">
    <view class="test-title">测试页面</view>
    <view class="test-content">这是一个简单的测试页面，用于验证项目功能。</view>
    <button class="test-button" @click="navigateToHome">前往首页</button>
  </view>
</template>

<script>
export default {
  methods: {
    navigateToHome() {
      uni.switchTab({
        url: '/pages/home/home'
      })
    }
  }
}
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
  min-height: 100vh;
}

.test-title {
  font-size: 48rpx;
  font-weight: bold;
  margin-bottom: 40rpx;
  color: #333;
}

.test-content {
  font-size: 32rpx;
  color: #666;
  margin-bottom: 60rpx;
  text-align: center;
}

.test-button {
  background-color: #007aff;
  color: white;
  font-size: 32rpx;
  padding: 20rpx 60rpx;
  border-radius: 10rpx;
}
</style>