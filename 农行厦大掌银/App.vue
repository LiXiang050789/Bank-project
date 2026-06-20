<template>
  <view class="app">
    <!-- uni-app会自动渲染pages.json中配置的页面 -->
  </view>
</template>

<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  }
}
</script>

<style>
/* 全局样式 */
page {
  font-size: 28rpx;
  color: #333;
  background-color: #f8f8f8;
}
</style>