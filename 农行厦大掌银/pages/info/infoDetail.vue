<template>
  <view class="info-detail-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="back-button" @tap="goBack">
        <text class="back-icon">←</text>
      </view>
      <text class="nav-title">信息详情</text>
      <view class="nav-right"></view>
    </view>

    <!-- 信息内容区域 -->
    <view class="info-content">
      <!-- 标题 -->
      <view class="info-title">{{infoItem.title}}</view>
      
      <!-- 元信息 -->
      <view class="info-meta">
        <text class="info-source">{{infoItem.source}}</text>
        <text class="info-time">{{infoItem.time}}</text>
        <view class="info-tag" v-if="infoItem.tag">{{infoItem.tag}}</view>
      </view>
      
      <!-- 分隔线 -->
      <view class="divider"></view>
      
      <!-- 详细内容 -->
      <view class="info-detail">
        <rich-text :nodes="infoItem.detail || defaultDetail"></rich-text>
      </view>
      
      <!-- 底部操作栏 -->
      <view class="action-bar">
        <button class="follow-button" :class="{ 'followed': isFollowed }" @tap="toggleFollow">
          {{ isFollowed ? '已关注' : '关注' }}
        </button>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        infoItem: {
          title: '',
          source: '',
          time: '',
          tag: '',
          category: 0,
          detail: ''
        },
        isFollowed: false,
        defaultDetail: '<p>该信息暂无详细内容。</p>'
      };
    },
    onLoad(options) {
      // 从URL参数中获取完整的信息对象
      if (options.infoItem) {
        try {
          this.infoItem = JSON.parse(decodeURIComponent(options.infoItem));
          
          // 模拟从数据源获取详细信息
          // 在实际项目中，这里应该是一个API请求
          this.fetchInfoDetail(this.infoItem.title);
          
          // 检查是否已关注
          this.checkFollowStatus(this.infoItem.title);
        } catch (error) {
          console.error('解析infoItem参数失败:', error);
          // 从URL参数中获取信息标题
          const title = decodeURIComponent(options.title || '');
          this.fetchInfoDetail(title);
          this.checkFollowStatus(title);
        }
      } else {
        // 从URL参数中获取信息标题
        const title = decodeURIComponent(options.title || '');
        this.fetchInfoDetail(title);
        this.checkFollowStatus(title);
      }
    },
    methods: {
      // 返回上一页
      goBack() {
        uni.navigateBack();
      },
      
      // 获取信息详情
      fetchInfoDetail(title) {
        // 模拟数据，实际项目中应从API获取
        const detailMap = {
          '厦门大学关于2024年新生入学须知': `
            <p>亲爱的2024级新生：</p>
            <p>欢迎加入厦门大学大家庭！为确保大家顺利入学，请仔细阅读以下须知：</p>
            <p>一、报到时间：2024年9月1日-2日</p>
            <p>二、报到地点：翔安校区体育馆</p>
            <p>三、所需材料：录取通知书、身份证、档案、团组织关系证明等</p>
            <p>四、住宿安排：详见随录取通知书寄送的住宿单</p>
            <p>五、其他注意事项：请关注"厦大迎新"公众号获取更多信息</p>
            <p>祝大家入学顺利！</p>
            <p>学生处</p>
            <p>2024年8月15日</p>
          `,
          '中国农业银行校园卡使用指南': `
            <p>尊敬的同学：</p>
            <p>为方便您在校园内的生活和学习，中国农业银行特为您提供校园卡服务。以下是使用指南：</p>
            <p>一、校园卡功能：</p>
            <p>1. 食堂就餐</p>
            <p>2. 校园超市购物</p>
            <p>3. 图书馆借阅</p>
            <p>4. 宿舍门禁</p>
            <p>二、充值方式：</p>
            <p>1. 微信公众号充值</p>
            <p>2. 校园卡服务机充值</p>
            <p>3. 银行网点充值</p>
            <p>三、挂失与补办：</p>
            <p>如卡片丢失，请立即通过以下方式挂失：</p>
            <p>1. 致电客服热线：95599</p>
            <p>2. 前往校园卡服务中心办理</p>
            <p>农行厦大支行</p>
            <p>2024年8月10日</p>
          `,
          '校园迎新活动安排通知': `
            <p>各学院、各新生班级：</p>
            <p>为帮助2024级新生尽快适应大学生活，学校团委将组织一系列迎新活动，具体安排如下：</p>
            <p>一、活动时间：2024年9月3日-9月10日</p>
            <p>二、活动内容：</p>
            <p>1. 新生见面会：各学院自行组织</p>
            <p>2. 校园参观：由志愿者带领</p>
            <p>3. 学长经验分享会</p>
            <p>4. 社团招新活动</p>
            <p>5. 新生篮球赛</p>
            <p>请各学院组织新生积极参与。</p>
            <p>团委</p>
            <p>2024年8月5日</p>
          `
        };
        
        // 已经在onLoad中设置了infoItem，这里只需要更新detail
        if (title && detailMap[title]) {
          this.infoItem.detail = detailMap[title];
        }
        
        // 如果infoItem还没有设置，则使用默认信息
        if (!this.infoItem.title && title) {
          this.infoItem = {
            title: title,
            source: '未知来源',
            time: '未知时间',
            tag: '',
            category: 0,
            detail: detailMap[title] || this.defaultDetail
          };
        }
      },
      
      // 检查关注状态
      checkFollowStatus(title) {
        // 模拟从本地存储或API检查关注状态
        const followedItems = uni.getStorageSync('followedInfoItems') || [];
        this.isFollowed = followedItems.includes(title);
      },
      
      // 切换关注状态
      toggleFollow() {
        const title = this.infoItem.title;
        let followedItems = uni.getStorageSync('followedInfoItems') || [];
        
        if (this.isFollowed) {
          // 取消关注
          followedItems = followedItems.filter(item => item !== title);
          uni.showToast({ title: '已取消关注', icon: 'none' });
        } else {
          // 添加关注
          followedItems.push(title);
          uni.showToast({ title: '关注成功', icon: 'success' });
        }
        
        // 保存到本地存储
        uni.setStorageSync('followedInfoItems', followedItems);
        this.isFollowed = !this.isFollowed;
      }
    }
  };
</script>

<style>
  .info-detail-container {
    min-height: 100vh;
    background-color: #f5f5f5;
  }

  /* 顶部导航栏 */
  .nav-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 90rpx;
    padding: 0 30rpx;
    background-color: white;
    border-bottom: 1rpx solid #f0f0f0;
  }

  .back-button {
    width: 60rpx;
    height: 60rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .back-icon {
    font-size: 36rpx;
    color: #333;
  }

  .nav-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }

  .nav-right {
    width: 60rpx;
  }

  /* 信息内容区域 */
  .info-content {
    padding: 30rpx;
    background-color: white;
    margin-bottom: 30rpx;
  }

  /* 标题 */
  .info-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
    line-height: 50rpx;
    margin-bottom: 20rpx;
  }

  /* 元信息 */
  .info-meta {
    display: flex;
    align-items: center;
    margin-bottom: 20rpx;
    flex-wrap: wrap;
  }

  .info-source {
    font-size: 28rpx;
    color: #666;
    margin-right: 20rpx;
  }

  .info-time {
    font-size: 26rpx;
    color: #999;
    margin-right: 20rpx;
  }

  .info-tag {
    padding: 5rpx 15rpx;
    background-color: #ff5252;
    color: white;
    font-size: 24rpx;
    border-radius: 15rpx;
  }

  /* 分隔线 */
  .divider {
    height: 1rpx;
    background-color: #f0f0f0;
    margin: 20rpx 0;
  }

  /* 详细内容 */
  .info-detail {
    padding: 10rpx 0;
  }

  .info-detail rich-text {
    font-size: 30rpx;
    line-height: 50rpx;
    color: #333;
  }

  .info-detail rich-text p {
    margin-bottom: 20rpx;
  }

  /* 底部操作栏 */
  .action-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20rpx 30rpx;
    background-color: white;
    border-top: 1rpx solid #f0f0f0;
  }

  .follow-button {
    width: 100%;
    height: 80rpx;
    background-color: #1e88e5;
    color: white;
    font-size: 32rpx;
    border-radius: 40rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .follow-button.followed {
    background-color: #e0e0e0;
    color: #666;
  }
</style>