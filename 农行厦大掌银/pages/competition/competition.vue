<template>
  <view class="competition-container">
    <!-- 页面标题 -->
    <view class="page-header">
      <text class="header-title">{{ competitionTitle }}</text>
    </view>
    
    <!-- 导航标签 -->
    <view class="nav-tabs">
      <view 
        v-for="(tab, index) in tabs" 
        :key="index" 
        :class="['tab-item', { active: activeTab === index }]"
        @click="switchTab(index)"
      >
        <text>{{ tab }}</text>
      </view>
    </view>
    
    <!-- 内容区域 -->
    <view class="content-area">
      <!-- 组队平台 -->
      <view v-if="activeTab === 0" class="team-platform">
        <!-- 我的队伍 -->
        <view class="section">
          <view class="section-title">
            <text>我的队伍</text>
          </view>
          
          <view class="my-team" v-if="myTeam">
            <view class="team-header">
              <view class="team-info">
                <text class="team-name">{{ myTeam.name }}</text>
                <text class="team-id">队伍ID: {{ myTeam.id }}</text>
              </view>
              <view class="team-status" :class="myTeam.status === '招募中' ? 'status-recruiting' : (myTeam.status === '已满员' ? 'status-full' : (myTeam.status === '已提交' ? 'status-submitted' : ''))">{{ myTeam.status }}</view>
            </view>
            
            <view class="team-members">
              <view class="members-title">
                <text>成员 ({{ myTeam.members.length }}/{{ myTeam.maxMembers }})</text>
              </view>
              
              <view class="member-list">
                <view class="member-item" v-for="(member, index) in myTeam.members" :key="index">
                  <view class="member-avatar" :style="{ backgroundColor: member.color }">{{ member.name.charAt(0) }}</view>
                  <view class="member-info">
                    <text class="member-name">{{ member.name }}</text>
                    <text class="member-role">{{ member.role }}</text>
                  </view>
                </view>
                
                <!-- 邀请成员按钮 -->
                <view class="invite-member" v-if="myTeam.members.length < myTeam.maxMembers">
                  <text>+</text>
                  <text>邀请成员</text>
                </view>
              </view>
            </view>
          </view>
          
          <!-- 没有队伍 -->
          <view class="no-team" v-else>
            <text class="no-team-icon">👥</text>
            <text class="no-team-text">您还没有加入或创建队伍</text>
            <button class="create-team-btn" @click="createTeam">创建队伍</button>
            <button class="join-team-btn" @click="joinTeam">加入队伍</button>
          </view>
        </view>
        
        <!-- 队伍列表 -->
        <view class="section">
          <view class="section-title">
            <text>推荐队伍</text>
          </view>
          
          <view class="team-list">
            <view class="team-item" v-for="(team, index) in recommendedTeams" :key="index">
              <view class="team-basic-info">
                <text class="team-item-name">{{ team.name }}</text>
                <text class="team-item-size">{{ team.members }}/{{ team.maxMembers }}</text>
              </view>
              <text class="team-item-desc">{{ team.description }}</text>
              <text class="team-recruite-type">招募需求：{{ team.recruiteType }}</text>
              <text class="team-contact">联系方式：{{ team.contact }}</text>
              <view class="team-item-tags">
                <view class="tag" v-for="(tag, tagIndex) in team.tags" :key="tagIndex">{{ tag }}</view>
              </view>
              <button class="apply-join-btn" @click.stop="applyJoinTeam(team)">申请加入</button>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 资源共享 -->
      <view v-if="activeTab === 1" class="resource-sharing">
        <view class="section">
          <view class="section-title">
            <text>共享资源</text>
            <button class="upload-btn" @click="uploadResource">上传资源</button>
          </view>
          
          <view class="resource-list">
            <view class="resource-item" v-for="(resource, index) in resources" :key="index" @click="downloadResource(resource)">
              <view class="resource-icon" :style="{ backgroundColor: resource.color }">{{ getResourceIcon(resource.type) }}</view>
              <view class="resource-info">
                <text class="resource-name">{{ resource.name }}</text>
                <view class="resource-meta">
                  <text class="resource-uploader">{{ resource.uploader }}</text>
                  <text class="resource-time">{{ resource.uploadTime }}</text>
                </view>
              </view>
              <view class="resource-size">{{ resource.size }}</view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 成果展示 -->
      <view v-if="activeTab === 2" class="achievement-showcase">
        <view class="section">
          <view class="section-title">
            <text>优秀成果</text>
          </view>
          
          <view class="achievement-list">
            <view class="achievement-item" v-for="(achievement, index) in achievements" :key="index">
              <view class="achievement-image" :style="{ backgroundColor: achievement.color }">{{ achievement.rank || '🏆' }}</view>
              <view class="achievement-info">
                <text class="achievement-title">{{ achievement.title }}</text>
                <text class="achievement-team">{{ achievement.teamName }}</text>
                <text class="achievement-desc">{{ achievement.description }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        competitionTitle: '竞赛专区',
        tabs: ['组队平台', '资源共享', '成果展示'],
        activeTab: 0,
        
        // 我的队伍数据
        myTeam: {
          id: 'TEAM12345',
          name: '金融创新战队',
          status: '招募中',
          maxMembers: 5,
          members: [
            {
              name: '张三',
              role: '队长',
              color: '#ff5252'
            },
            {
              name: '李四',
              role: '队员',
              color: '#2196f3'
            },
            {
              name: '王五',
              role: '队员',
              color: '#4caf50'
            }
          ]
        },
        
        // 推荐队伍数据
        recommendedTeams: [
          {
            id: 'TEAM12346',
            name: '数据分析小组',
            description: '专注于金融数据挖掘与分析',
            members: 3,
            maxMembers: 4,
            tags: ['数据分析', 'Python', '金融'],
            recruiteType: '需要擅长Python数据分析的队员',
            contact: '微信：data_analyst'
          },
          {
            id: 'TEAM12347',
            name: '商业模式创新队',
            description: '探索金融科技领域的创新商业模式',
            members: 2,
            maxMembers: 5,
            tags: ['商业模式', '创新', '金融科技'],
            recruiteType: '需要有商业计划书撰写经验的队员',
            contact: 'QQ群：123456789'
          },
          {
            id: 'TEAM12348',
            name: '金融知识达人队',
            description: '金融知识扎实，擅长理论结合实际',
            members: 4,
            maxMembers: 5,
            tags: ['金融知识', '理论研究', '案例分析'],
            recruiteType: '需要熟悉银行理财产品的队员',
            contact: '邮箱：finance_team@example.com'
          },
          {
            id: 'TEAM12349',
            name: '技术开发小组',
            description: '负责竞赛相关应用系统的开发与实现',
            members: 2,
            maxMembers: 4,
            tags: ['编程', '前端开发', '后端开发'],
            recruiteType: '需要熟悉Vue.js或小程序开发的队员',
            contact: '电话：13800138000'
          },
          {
            id: 'TEAM12350',
            name: '市场营销团队',
            description: '负责产品营销策略设计与推广方案制定',
            members: 1,
            maxMembers: 3,
            tags: ['市场营销', '创意策划', '推广'],
            recruiteType: '需要有市场营销经验或创意策划能力的队员',
            contact: '微信：marketing_2024'
          }
        ],
        
        // 资源列表数据
        resources: [
          {
            id: 'RES1001',
            name: '农行杯竞赛往届题目合集.pdf',
            type: 'pdf',
            size: '2.5MB',
            uploader: '竞赛组委会',
            uploadTime: '2024-08-15',
            color: '#e91e63'
          },
          {
            id: 'RES1002',
            name: '金融数据分析模板.xlsx',
            type: 'excel',
            size: '1.8MB',
            uploader: '李教授',
            uploadTime: '2024-08-20',
            color: '#4caf50'
          },
          {
            id: 'RES1003',
            name: '商业计划书模板.pptx',
            type: 'ppt',
            size: '5.2MB',
            uploader: '王学长',
            uploadTime: '2024-08-25',
            color: '#ff9800'
          },
          {
            id: 'RES1004',
            name: '竞赛答辩技巧分享.docx',
            type: 'word',
            size: '1.2MB',
            uploader: '张学姐',
            uploadTime: '2024-08-30',
            color: '#2196f3'
          }
        ],
        
        // 成果展示数据
        achievements: [
          {
            title: '智慧校园管理系统',
            teamName: '创新团队',
            description: '基于人工智能的校园智能管理解决方案',
            color: '#e91e63',
            rank: '🥇'
          },
          {
            title: '校园金融服务平台',
            teamName: '金融科技团队',
            description: '为大学生提供便捷金融服务的移动应用',
            color: '#9c27b0',
            rank: '🥈'
          },
          {
            title: '校园生活助手',
            teamName: '生活科技小组',
            description: '整合校园各类生活服务的一站式平台',
            color: '#673ab7',
            rank: '🥉'
          }
        ]
      };
    },
    
    onLoad() {
      // 页面加载时获取数据
      this.loadTeamData()
      this.loadResourceData()
    },
    
    methods: {
      // 加载队伍数据
      loadTeamData() {
        // 模拟加载队伍数据
        console.log('加载队伍数据...');
      },
      
      // 加载资源数据
      loadResourceData() {
        // 模拟加载资源数据
        console.log('加载资源数据...');
      },
      
      // 切换标签页
      switchTab(index) {
        this.activeTab = index;
      },
      
      // 获取队伍状态样式
      getTeamStatusClass(status) {
        if (status === '招募中') return 'status-recruiting';
        if (status === '已满员') return 'status-full';
        if (status === '已提交') return 'status-submitted';
        return '';
      },
      
      // 创建队伍
      createTeam() {
        uni.showToast({
          title: '创建队伍功能待实现',
          icon: 'none'
        });
      },
      
      // 加入队伍
      joinTeam() {
        uni.showToast({
          title: '加入队伍功能待实现',
          icon: 'none'
        });
      },
      
      // 查看队伍详情
      viewTeamDetail(team) {
        uni.showToast({
          title: '查看队伍详情功能待实现',
          icon: 'none'
        });
      },
      
      // 申请加入队伍
      applyJoinTeam(team) {
        uni.showToast({
          title: '已申请加入' + team.name,
          icon: 'success'
        });
      },
      
      // 上传资源
      uploadResource() {
        uni.showToast({
          title: '上传资源功能待实现',
          icon: 'none'
        });
      },
      
      // 下载资源
      downloadResource(resource) {
        uni.showToast({
          title: '下载资源功能待实现',
          icon: 'none'
        });
      },
      
      // 获取资源图标
      getResourceIcon(type) {
        switch (type) {
          case 'pdf':
            return '📄';
          case 'excel':
            return '📊';
          case 'ppt':
            return '🎞️';
          case 'word':
            return '📝';
          default:
            return '📎';
        }
      }
    }
  };
</script>

<style>
  .competition-container {
    padding: 0;
    background-color: #f5f5f5;
  }
  
  /* 页面标题样式 */
  .page-header {
    padding: 30rpx;
    background-color: white;
    border-bottom: 1rpx solid #f0f0f0;
    position: sticky;
    top: 0;
    z-index: 10;
  }
  
  .header-title {
    font-size: 36rpx;
    font-weight: bold;
    color: #333;
  }
  
  /* 导航标签样式 */
  .nav-tabs {
    display: flex;
    background-color: white;
    border-bottom: 1rpx solid #f0f0f0;
    position: sticky;
    top: 96rpx;
    z-index: 9;
  }
  
  .tab-item {
    flex: 1;
    padding: 25rpx 0;
    text-align: center;
    font-size: 28rpx;
    color: #666;
    border-bottom: 3rpx solid transparent;
  }
  
  .tab-item.active {
    color: #1e88e5;
    border-bottom-color: #1e88e5;
    font-weight: bold;
  }
  
  /* 内容区域样式 */
  .content-area {
    padding: 20rpx;
  }
  
  /* 通用区块样式 */
  .section {
    background-color: white;
    border-radius: 12rpx;
    padding: 30rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
  }
  
  .section-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 32rpx;
    font-weight: bold;
    color: #333;
    margin-bottom: 30rpx;
  }
  
  /* 组队平台样式 */
  .my-team {
    background-color: #f8f9fa;
    border-radius: 8rpx;
    padding: 20rpx;
  }
  
  .team-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20rpx;
  }
  
  .team-info {
    flex: 1;
  }
  
  .team-name {
    font-size: 30rpx;
    font-weight: bold;
    color: #333;
    display: block;
    margin-bottom: 5rpx;
  }
  
  .team-id {
    font-size: 24rpx;
    color: #999;
  }
  
  .team-status {
    padding: 8rpx 20rpx;
    border-radius: 20rpx;
    font-size: 24rpx;
    font-weight: bold;
  }
  
  .status-recruiting {
    background-color: #e3f2fd;
    color: #1976d2;
  }
  
  .status-full {
    background-color: #e8f5e9;
    color: #2e7d32;
  }
  
  .status-submitted {
    background-color: #fff3e0;
    color: #f57c00;
  }
  
  .team-members {
    margin-top: 20rpx;
  }
  
  .members-title {
    font-size: 26rpx;
    color: #666;
    margin-bottom: 15rpx;
  }
  
  .member-list {
    display: flex;
    flex-wrap: wrap;
  }
  
  .member-item {
    display: flex;
    align-items: center;
    margin-right: 30rpx;
    margin-bottom: 20rpx;
  }
  
  .member-avatar {
    width: 60rpx;
    height: 60rpx;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 30rpx;
    font-weight: bold;
    margin-right: 10rpx;
  }
  
  .member-info {
    display: flex;
    flex-direction: column;
  }
  
  .member-name {
    font-size: 26rpx;
    color: #333;
  }
  
  .member-role {
    font-size: 22rpx;
    color: #999;
  }
  
  .invite-member {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 80rpx;
    height: 80rpx;
    border: 2rpx dashed #ddd;
    border-radius: 8rpx;
    color: #999;
  }
  
  .invite-member text:first-child {
    font-size: 40rpx;
    line-height: 40rpx;
  }
  
  .invite-member text:last-child {
    font-size: 20rpx;
    line-height: 24rpx;
  }
  
  .no-team {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60rpx 20rpx;
    color: #999;
  }
  
  .no-team-icon {
    font-size: 120rpx;
    margin-bottom: 20rpx;
  }
  
  .no-team-text {
    font-size: 28rpx;
    margin-bottom: 30rpx;
  }
  
  .create-team-btn,
  .join-team-btn {
    width: 280rpx;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 28rpx;
    margin-bottom: 20rpx;
  }
  
  .create-team-btn {
    background-color: #1e88e5;
    color: white;
  }
  
  .join-team-btn {
    background-color: white;
    color: #1e88e5;
    border: 1rpx solid #1e88e5;
  }
  
  .team-list {
    margin-top: 20rpx;
  }
  
  .team-item {
    padding: 20rpx;
    border: 1rpx solid #f0f0f0;
    border-radius: 8rpx;
    margin-bottom: 20rpx;
  }
  
  .team-basic-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10rpx;
  }
  
  .team-item-name {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
  }
  
  .team-item-size {
    font-size: 24rpx;
    color: #999;
  }
  
  .team-item-desc {
    font-size: 26rpx;
    color: #666;
    margin-bottom: 15rpx;
    line-height: 38rpx;
  }
  
  .team-item-tags {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 15rpx;
  }
  
  .tag {
    padding: 5rpx 15rpx;
    background-color: #f5f5f5;
    border-radius: 15rpx;
    font-size: 22rpx;
    color: #666;
    margin-right: 10rpx;
    margin-bottom: 10rpx;
  }
  
  .team-recruite-type {
    font-size: 26rpx;
    color: #333;
    margin-bottom: 10rpx;
    display: block;
  }
  
  .team-contact {
    font-size: 26rpx;
    color: #1e88e5;
    margin-bottom: 15rpx;
    display: block;
  }
  
  .apply-join-btn {
    width: 100%;
    height: 80rpx;
    line-height: 80rpx;
    font-size: 28rpx;
    background-color: #1e88e5;
    color: white;
    border-radius: 8rpx;
  }
  
  /* 资源共享样式 */
  .upload-btn {
    width: 150rpx;
    height: 60rpx;
    line-height: 60rpx;
    font-size: 26rpx;
    background-color: #1e88e5;
    color: white;
  }
  
  .resource-list {
    margin-top: 20rpx;
  }
  
  .resource-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
  }
  
  .resource-item:last-child {
    border-bottom: none;
  }
  
  .resource-icon {
    width: 80rpx;
    height: 80rpx;
    border-radius: 8rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40rpx;
    margin-right: 20rpx;
  }
  
  .resource-info {
    flex: 1;
  }
  
  .resource-name {
    font-size: 28rpx;
    color: #333;
    display: block;
    margin-bottom: 10rpx;
  }
  
  .resource-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .resource-uploader {
    font-size: 24rpx;
    color: #666;
  }
  
  .resource-time {
    font-size: 24rpx;
    color: #999;
  }
  
  .resource-size {
    font-size: 24rpx;
    color: #999;
  }
  
  /* 成果展示样式 */
  .achievement-list {
    margin-top: 20rpx;
  }
  
  .achievement-item {
    display: flex;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f0f0f0;
  }
  
  .achievement-item:last-child {
    border-bottom: none;
  }
  
  .achievement-image {
    width: 100rpx;
    height: 100rpx;
    border-radius: 8rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 50rpx;
    margin-right: 20rpx;
  }
  
  .achievement-info {
    flex: 1;
  }
  
  .achievement-title {
    font-size: 28rpx;
    font-weight: bold;
    color: #333;
    display: block;
    margin-bottom: 10rpx;
  }
  
  .achievement-team {
    font-size: 24rpx;
    color: #1e88e5;
    display: block;
    margin-bottom: 10rpx;
  }
  
  .achievement-desc {
    font-size: 26rpx;
    color: #666;
    line-height: 38rpx;
  }
</style>