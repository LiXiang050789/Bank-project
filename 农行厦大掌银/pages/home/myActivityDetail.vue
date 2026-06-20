<template>
  <view class="my-activity-detail-container">
    <!-- 页面头部 -->
    <view class="activity-header">
      <view class="activity-date">
        <text class="activity-month">{{activity.month}}</text>
        <text class="activity-day">{{activity.day}}</text>
      </view>
      <view class="activity-title">
        {{activity.title}}
      </view>
      <view class="activity-status" :class="statusClass">
        {{activity.status}}
      </view>
    </view>
    
    <!-- 活动基本流程 -->
    <view class="section">
      <view class="section-title">活动基本流程</view>
      <view class="process-content">
        <view class="process-step" v-for="(step, index) in activityProcess" :key="index">
          <view class="step-number">{{index + 1}}</view>
          <view class="step-content">
            <view class="step-title">{{step.title}}</view>
            <view class="step-desc">{{step.desc}}</view>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 活动基本要求 -->
    <view class="section">
      <view class="section-title">活动基本要求</view>
      <view class="requirements-content">
        <view class="requirement-item" v-for="(requirement, index) in activityRequirements" :key="index">
          <view class="requirement-icon">•</view>
          <view class="requirement-text">{{requirement}}</view>
        </view>
      </view>
    </view>
    
    <!-- 活动状态按键 -->
    <view class="status-button-container">
      <button class="status-button" :class="buttonStatusClass" @click="goToCompetition">
        进行中
      </button>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        activity: {
          month: '',
          day: '',
          title: '',
          status: ''
        },
        // 活动基本流程
        activityProcess: [],
        // 活动基本要求
        activityRequirements: []
      };
    },
    computed: {
      // 计算属性：根据活动状态获取对应的CSS类
      statusClass() {
        if (this.activity.status === '进行中') return 'status-in-progress';
        if (this.activity.status === '已报名') return 'status-registered';
        if (this.activity.status === '已完成') return 'status-completed';
        if (this.activity.status === '已取消') return 'status-cancelled';
        return '';
      },
      // 计算属性：根据活动状态获取按钮的CSS类
      buttonStatusClass() {
        if (this.activity.status === '进行中') return 'button-in-progress';
        if (this.activity.status === '已报名') return 'button-registered';
        if (this.activity.status === '已完成') return 'button-completed';
        if (this.activity.status === '已取消') return 'button-cancelled';
        return '';
      },
    },
    onLoad(options) {
      // 接收从主页传递过来的活动数据
      console.log('接收到的活动数据:', options.activity);
      const activityData = JSON.parse(decodeURIComponent(options.activity));
      this.activity = activityData;
      console.log('解析后的活动数据:', this.activity);
      console.log('活动状态:', this.activity.status);
      
      // 根据活动标题设置不同的活动流程和要求
      this.setActivityDetails();
    },
    methods: {
      // 根据活动标题设置活动流程和要求
      setActivityDetails() {
        switch(this.activity.title) {
          case '参加农行杯学业竞赛':
            this.activityProcess = [
              {
                title: '报名阶段',
                desc: '提交个人信息和相关证明材料'
              },
              {
                title: '初赛阶段',
                desc: '在线答题，测试基础知识'
              },
              {
                title: '复赛阶段',
                desc: '现场答辩，展示专业技能'
              },
              {
                title: '决赛阶段',
                desc: '项目展示和最终评选'
              }
            ];
            this.activityRequirements = [
              '厦门大学在校学生',
              '年满18周岁',
              '具有良好的专业基础知识',
              '遵守竞赛规则，诚实守信'
            ];
            break;
          case '校园编程竞赛':
            this.activityProcess = [
              {
                title: '报名确认',
                desc: '确认参赛信息并领取参赛物资'
              },
              {
                title: '编程挑战',
                desc: '在规定时间内完成编程任务'
              },
              {
                title: '作品评审',
                desc: '评委评审并打分'
              },
              {
                title: '颁奖仪式',
                desc: '公布结果并颁发奖项'
              }
            ];
            this.activityRequirements = [
              '具备一定的编程基础',
              '能够独立完成编程任务',
              '遵守竞赛纪律，不得作弊',
              '提前熟悉比赛环境和规则'
            ];
            break;
          case '校园金融知识讲座':
            this.activityProcess = [
              {
                title: '签到入场',
                desc: '签到并领取学习资料'
              },
              {
                title: '主题演讲',
                desc: '专业人士讲解金融知识'
              },
              {
                title: '互动环节',
                desc: '提问解答和讨论交流'
              },
              {
                title: '活动总结',
                desc: '总结要点并发放纪念品'
              }
            ];
            this.activityRequirements = [
              '准时参加，不迟到早退',
              '保持会场安静，遵守秩序',
              '积极参与互动，提出问题',
              '尊重讲师和工作人员'
            ];
            break;
          default:
            this.activityProcess = [
              {
                title: '活动准备',
                desc: '了解活动详情并做好准备'
              },
              {
                title: '活动参与',
                desc: '积极参与活动各个环节'
              },
              {
                title: '活动总结',
                desc: '分享活动感受和收获'
              }
            ];
            this.activityRequirements = [
              '遵守活动规则',
              '保持良好的活动秩序',
              '尊重其他参与者',
              '积极参与活动互动'
            ];
        }
      },
      
      // 始终返回"进行中"作为状态按钮文本
      getStatusButtonText() {
        return '进行中';
      },
      
      // 跳转到竞赛页面
      goToCompetition() {
        uni.navigateTo({
          url: '/pages/competition/competition'
        });
      }
    }
  };
</script>

<style>
  .my-activity-detail-container {
    padding: 30rpx;
    min-height: 100vh;
    background-color: #f5f5f5;
  }
  
  /* 页面头部样式 */
  .activity-header {
    background-color: white;
    border-radius: 20rpx;
    padding: 40rpx;
    margin-bottom: 30rpx;
    box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
  }
  
  .activity-date {
    display: flex;
    align-items: flex-end;
    margin-bottom: 20rpx;
  }
  
  .activity-month {
    font-size: 40rpx;
    font-weight: bold;
    color: #1e88e5;
  }
  
  .activity-day {
    font-size: 60rpx;
    font-weight: bold;
    color: #1e88e5;
    margin-left: 10rpx;
  }
  
  .activity-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 20rpx;
    line-height: 50rpx;
  }
  
  .activity-status {
    display: inline-block;
    padding: 10rpx 30rpx;
    border-radius: 20rpx;
    font-size: 28rpx;
    font-weight: bold;
    color: white;
  }
  
  .status-in-progress {
    background-color: #ff9800;
  }
  
  .status-registered {
    background-color: #2196f3;
  }
  
  .status-completed {
    background-color: #4caf50;
  }
  
  .status-cancelled {
    background-color: #f44336;
  }
  
  /* 通用区块样式 */
  .section {
    background-color: white;
    border-radius: 20rpx;
    padding: 40rpx;
    margin-bottom: 30rpx;
    box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
  }
  
  .section-title {
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 30rpx;
    padding-bottom: 20rpx;
    border-bottom: 2rpx solid #f0f0f0;
  }
  
  /* 活动流程样式 */
  .process-step {
    display: flex;
    margin-bottom: 40rpx;
  }
  
  .process-step:last-child {
    margin-bottom: 0;
  }
  
  .step-number {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    background-color: #1e88e5;
    color: white;
    font-size: 32rpx;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20rpx;
  }
  
  .step-content {
    flex: 1;
  }
  
  .step-title {
    font-size: 30rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 10rpx;
  }
  
  .step-desc {
    font-size: 28rpx;
    color: #666;
    line-height: 40rpx;
  }
  
  /* 活动要求样式 */
  .requirement-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 20rpx;
  }
  
  .requirement-item:last-child {
    margin-bottom: 0;
  }
  
  .requirement-icon {
    color: #1e88e5;
    font-size: 32rpx;
    margin-right: 20rpx;
    line-height: 40rpx;
  }
  
  .requirement-text {
    font-size: 28rpx;
    color: #333;
    line-height: 40rpx;
  }
  
  /* 状态按钮样式 */
  .status-button-container {
    padding: 20rpx 0 40rpx;
  }
  
  .status-button {
    width: 100%;
    height: 96rpx;
    border-radius: 48rpx;
    font-size: 32rpx;
    font-weight: bold;
    color: white;
    border: none;
  }
  
  .button-in-progress {
    background-color: #ff9800;
  }
  
  .button-registered {
    background-color: #2196f3;
  }
  
  .button-completed {
    background-color: #4caf50;
  }
  
  .button-cancelled {
    background-color: #f44336;
  }
</style>