<template>
  <view class="simple-hobby-selector">
    <view class="page-header">
      <text class="page-title">个人信息采集</text>
    </view>
    
    <view class="page-content">
      <!-- 第一部分：兴趣爱好 -->
      <view class="question-section">
        <view class="question-text">你的兴趣爱好是什么？</view>
        <view class="hobby-list">
          <view class="hobby-item" v-for="(hobby, index) in hobbies" :key="index" @click="selectHobby(index)">
            <text class="hobby-text">{{hobby.name}}</text>
            <view class="checkbox" :class="{ 'checked': hobby.selected }"></view>
          </view>
        </view>
      </view>
      
      <!-- 第二部分：支付方式 -->
      <view class="question-section">
        <view class="question-text">你目前最常用的校园支付方式是什么？</view>
        <view class="option-list">
          <view class="option-item" v-for="(option, index) in paymentOptions" :key="index" @click="selectPayment(index)">
            <text class="option-text">{{option.name}}</text>
            <view class="radio" :class="{ 'selected': option.selected }"></view>
          </view>
        </view>
      </view>
      
      <!-- 第三部分：使用意愿 -->
      <view class="question-section">
        <view class="question-text">如果使用这个小程序可以享受农行专属优惠，你的使用意愿会？</view>
        <view class="option-list">
          <view class="option-item" v-for="(option, index) in intentionOptions" :key="index" @click="selectIntention(index)">
            <text class="option-text">{{option.name}}</text>
            <view class="radio" :class="{ 'selected': option.selected }"></view>
          </view>
        </view>
      </view>
      
      <!-- 确认按钮 -->
      <button class="confirm-button" @click="confirm">确认选择</button>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        hobbies: [
          { name: '参加社团', selected: false },
          { name: '参加体育赛事', selected: false },
          { name: '关注财经新闻', selected: false },
          { name: '玩虚拟股票', selected: false },
          { name: '旅游', selected: false },
          { name: '参加学业竞赛', selected: false },
          { name: '刷论坛', selected: false },
          { name: '学习', selected: false }
        ],
        paymentOptions: [
          { name: '手机支付', selected: false },
          { name: '校园卡', selected: false },
          { name: '现金', selected: false }
        ],
        intentionOptions: [
          { name: '大幅提升', selected: false },
          { name: '略有影响', selected: false },
          { name: '无影响', selected: false }
        ]
      }
    },
    methods: {
      selectHobby(index) {
        this.hobbies[index].selected = !this.hobbies[index].selected;
      },
      
      getSelectedCount() {
        return this.hobbies.filter(hobby => hobby.selected).length;
      },
      
      // 选择支付方式（单选）
      selectPayment(index) {
        this.paymentOptions.forEach((option, i) => {
          option.selected = i === index;
        });
      },
      
      // 选择使用意愿（单选）
      selectIntention(index) {
        this.intentionOptions.forEach((option, i) => {
          option.selected = i === index;
        });
      },
      
      confirm() {
        const selectedHobbies = this.hobbies
          .filter(hobby => hobby.selected)
          .map(hobby => hobby.name);
        
        // 获取选中的支付方式
        const selectedPayment = this.paymentOptions
          .find(option => option.selected)?.name || '';
        
        // 获取选中的使用意愿
        const selectedIntention = this.intentionOptions
          .find(option => option.selected)?.name || '';
        
        // 保存到本地存储
        uni.setStorageSync('selectedHobbies', selectedHobbies);
        uni.setStorageSync('selectedPayment', selectedPayment);
        uni.setStorageSync('selectedIntention', selectedIntention);
        
        // 显示成功提示
        uni.showToast({
          title: '选择成功！',
          icon: 'success'
        });
        
        // 跳转到主页
        setTimeout(() => {
          uni.switchTab({
            url: '/pages/home/home'
          });
        }, 1500);
      }
    }
  }
</script>

<style>
  .simple-hobby-selector {
    width: 100%;
    min-height: 100vh;
    background-color: #f8f9fa;
  }
  
  .page-header {
    padding: 40rpx 0;
    background-color: #1e88e5;
    text-align: center;
  }
  
  .page-title {
    font-size: 36rpx;
    color: white;
    font-weight: bold;
  }
  
  .page-content {
    padding: 40rpx 30rpx;
  }
  
  /* 问题部分样式 */
  .question-section {
    margin-bottom: 40rpx;
  }
  
  .question-text {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
  }
  
  /* 兴趣爱好列表样式 */
  .hobby-list {
    background-color: white;
    border-radius: 20rpx;
    padding: 20rpx;
  }
  
  .hobby-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
  }
  
  .hobby-item:last-child {
    border-bottom: none;
  }
  
  .hobby-text {
    font-size: 32rpx;
    color: #333;
  }
  
  /* 复选框样式 */
  .checkbox {
    width: 40rpx;
    height: 40rpx;
    border: 2rpx solid #ddd;
    border-radius: 8rpx;
  }
  
  .checkbox.checked {
    background-color: #1e88e5;
    border-color: #1e88e5;
    background-image: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNiAxMGwxLjQgMS40IDQtNGw0IDRoLTkuNHoiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC44KSIvPjwvc3ZnPg==');
    background-size: 80%;
    background-position: center;
    background-repeat: no-repeat;
  }
  
  /* 选项列表样式 */
  .option-list {
    background-color: white;
    border-radius: 20rpx;
    padding: 20rpx;
  }
  
  .option-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 30rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
  }
  
  .option-item:last-child {
    border-bottom: none;
  }
  
  .option-text {
    font-size: 32rpx;
    color: #333;
  }
  
  /* 单选框样式 */
  .radio {
    width: 40rpx;
    height: 40rpx;
    border: 2rpx solid #ddd;
    border-radius: 50%;
    position: relative;
  }
  
  .radio.selected {
    border-color: #1e88e5;
  }
  
  .radio.selected::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 20rpx;
    height: 20rpx;
    background-color: #1e88e5;
    border-radius: 50%;
  }
  
  /* 确认按钮样式 */
  .confirm-button {
    width: 100%;
    height: 90rpx;
    background-color: #1e88e5;
    color: white;
    font-size: 32rpx;
    border-radius: 45rpx;
    margin-top: 20rpx;
  }
</style>