<template>
  <view class="notification-method-container">
    <view class="header">
      <text class="title">活动提醒方式选择</text>
    </view>
    
    <view class="content">
      <view class="question">
        <text>您想我们通过什么样的方式来进行活动提醒？</text>
      </view>
      
      <view class="options">
        <view class="option-item" v-for="(option, index) in options" :key="index">
          <view class="checkbox" :class="{ 'checked': selectedOptions.includes(index) }" @click="toggleOption(index)">
            <text v-if="selectedOptions.includes(index)">✓</text>
          </view>
          <text class="option-text">{{ option }}</text>
        </view>
      </view>
    </view>
    
    <view class="footer">
      <button class="confirm-btn" @click="confirmSelection">确定</button>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        options: [
          '以短信形式通知',
          '通过微信小程序进行通知',
          '由工作人员打电话进行通知'
        ],
        selectedOptions: []
      };
    },
    methods: {
      // 切换选项的选中状态
      toggleOption(index) {
        const optionIndex = this.selectedOptions.indexOf(index);
        if (optionIndex > -1) {
          this.selectedOptions.splice(optionIndex, 1);
        } else {
          this.selectedOptions.push(index);
        }
      },
      
      // 确认选择
      confirmSelection() {
        if (this.selectedOptions.length === 0) {
          uni.showToast({
            title: '请至少选择一种通知方式',
            icon: 'none'
          });
          return;
        }
        
        // 可以在这里处理选中的通知方式，比如保存到本地存储或发送到服务器
        const selectedMethods = this.selectedOptions.map(index => this.options[index]);
        console.log('用户选择的通知方式:', selectedMethods);
        
        // 显示选择成功提示
        uni.showToast({
          title: '通知方式设置成功',
          icon: 'success',
          duration: 2000,
          success: () => {
            // 延迟返回上一页
            setTimeout(() => {
              uni.navigateBack();
            }, 1500);
          }
        });
      }
    }
  };
</script>

<style>
  .notification-method-container {
    padding: 30rpx;
    min-height: 100vh;
    background-color: #f5f5f5;
  }
  
  .header {
    padding: 20rpx 0;
    margin-bottom: 40rpx;
  }
  
  .title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }
  
  .content {
    background-color: #fff;
    border-radius: 20rpx;
    padding: 40rpx;
    margin-bottom: 40rpx;
  }
  
  .question {
    margin-bottom: 40rpx;
  }
  
  .question text {
    font-size: 32rpx;
    color: #333;
    line-height: 50rpx;
  }
  
  .options {
    width: 100%;
  }
  
  .option-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #eee;
  }
  
  .option-item:last-child {
    border-bottom: none;
  }
  
  .checkbox {
    width: 48rpx;
    height: 48rpx;
    border: 2rpx solid #ddd;
    border-radius: 8rpx;
    margin-right: 20rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #fff;
  }
  
  .checkbox.checked {
    background-color: #1e88e5;
    border-color: #1e88e5;
  }
  
  .checkbox.checked text {
    color: #fff;
    font-size: 24rpx;
  }
  
  .option-text {
    font-size: 30rpx;
    color: #333;
  }
  
  .footer {
    padding: 20rpx 0;
  }
  
  .confirm-btn {
    background-color: #1e88e5;
    color: #fff;
    border-radius: 80rpx;
    font-size: 32rpx;
    font-weight: bold;
  }
</style>