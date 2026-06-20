<template>
	<view class="info-container">
		<!-- 页面标题 -->
		<view class="page-header">
			<text class="header-title">信息中心</text>
			<view class="my-info-btn" @click="goToMyInfo">我的信息</view>
		</view>
		
		<!-- 信息分类导航 -->
		<view class="info-tabs">
			<view class="tab-item" :class="{ active: currentTab === 0 }" @click="switchTab(0)">全部</view>
			<view class="tab-item" :class="{ active: currentTab === 1 }" @click="switchTab(1)">通知公告</view>
			<view class="tab-item" :class="{ active: currentTab === 2 }" @click="switchTab(2)">活动信息</view>
			<view class="tab-item" :class="{ active: currentTab === 3 }" @click="switchTab(3)">金融资讯</view>
		</view>
		
		<!-- 信息列表 -->
		<view class="info-list">
			<view class="info-item" v-for="(item, index) in filteredInfoList" :key="index" @click="viewInfoDetail(item)">
				<view class="info-content">
					<view class="info-title">{{item.title}}</view>
					<view class="info-meta">
						<text class="info-source">{{item.source}}</text>
						<text class="info-time">{{item.time}}</text>
					</view>
				</view>
				<view class="info-tag" v-if="item.tag">{{item.tag}}</view>
			</view>
		</view>
		
		<!-- 无数据提示 -->
		<view class="empty-tip" v-if="filteredInfoList.length === 0">
			<text>暂无相关信息</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				currentTab: 0,
				infoList: [
					{
						title: '厦门大学关于2024年新生入学须知',
						source: '学生处',
						time: '2024-08-15',
						tag: '重要',
						category: 1
					},
					{
						title: '中国农业银行校园卡使用指南',
						source: '农行厦大支行',
						time: '2024-08-10',
						category: 3
					},
					{
						title: '校园迎新活动安排通知',
						source: '团委',
						time: '2024-08-05',
						category: 2
					},
					{
						title: '奖学金申请开始，请符合条件的同学及时提交材料',
						source: '学生处',
						time: '2024-08-01',
						tag: '通知',
						category: 1
					},
					{
						title: '校园招聘会将于下月举行，多家企业参会',
						source: '就业指导中心',
						time: '2024-07-28',
						category: 2
					},
					{
						title: '大学生金融知识讲座',
						source: '农行厦大支行',
						time: '2024-07-25',
						tag: '活动',
						category: 3
					},
					{
						title: '关于开展校园安全月活动的通知',
						source: '保卫处',
						time: '2024-07-20',
						tag: '重要',
						category: 1
					}
				]
			};
		},
		computed: {
			// 根据当前选中的标签过滤信息列表
			filteredInfoList() {
				if (this.currentTab === 0) {
					// 全部标签，返回所有信息
					return this.infoList;
				} else {
					// 根据分类过滤
					return this.infoList.filter(item => item.category === this.currentTab);
				}
			}
		},
		methods: {
			// 切换标签
			switchTab(index) {
				this.currentTab = index;
			},
			// 查看信息详情
		viewInfoDetail(item) {
			// 跳转到信息详情页面
			uni.navigateTo({
				url: '/pages/info/infoDetail?infoItem=' + encodeURIComponent(JSON.stringify(item))
			});
		},
		// 跳转到我的信息页面
		goToMyInfo() {
			uni.navigateTo({
				url: '/pages/info/myInfo'
			});
		}
		}
	};
</script>

<style>
	.info-container {
		padding: 0;
	}

	/* 页面标题样式 */
	.page-header {
		padding: 30rpx;
		background-color: white;
		border-bottom: 1rpx solid #f0f0f0;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	/* 我的信息按钮样式 */
	.my-info-btn {
		font-size: 28rpx;
		color: #1e88e5;
		padding: 10rpx 20rpx;
		border: 1rpx solid #1e88e5;
		border-radius: 8rpx;
	}

	.header-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
	}

	/* 信息分类导航样式 */
	.info-tabs {
		display: flex;
		background-color: white;
		border-bottom: 1rpx solid #f0f0f0;
		overflow-x: auto;
	}

	.tab-item {
		padding: 25rpx 30rpx;
		font-size: 28rpx;
		color: #666;
		text-align: center;
		writing-mode: vertical-rl;
	}

	.tab-item.active {
		color: #1e88e5;
		border-bottom: 4rpx solid #1e88e5;
	}

	/* 信息列表样式 */
	.info-list {
		background-color: #f5f5f5;
		padding: 20rpx;
	}

	.info-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		background-color: white;
		border-radius: 12rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.info-content {
		flex: 1;
		padding-right: 20rpx;
	}

	.info-title {
		font-size: 30rpx;
		color: #333;
		margin-bottom: 10rpx;
		line-height: 44rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		box-orient: vertical;
	}

	.info-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.info-source {
		font-size: 26rpx;
		color: #666;
	}

	.info-time {
		font-size: 24rpx;
		color: #999;
	}

	.info-tag {
		padding: 5rpx 15rpx;
		background-color: #ff5252;
		color: white;
		font-size: 24rpx;
		border-radius: 15rpx;
	}

	/* 无数据提示样式 */
	.empty-tip {
		padding: 100rpx 0;
		text-align: center;
	}

	.empty-tip text {
		font-size: 28rpx;
		color: #999;
	}
</style>