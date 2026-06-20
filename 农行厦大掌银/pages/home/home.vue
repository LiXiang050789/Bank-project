<template>
	<view class="home-container">
		<!-- 快捷功能区域 -->
		<view class="quick-actions">
			<view class="quick-action-btn" @click="goToPayCode">
				<view class="action-icon">💳</view>
				<text class="action-text">付款码</text>
			</view>
			<view class="quick-action-btn" @click="scanQRCode">
				<view class="action-icon">📷</view>
				<text class="action-text">扫一扫</text>
			</view>
		</view>
		
		<!-- 头部搜索区域 -->
		<view class="search-header">
			<view class="search-bar">
				<view class="search-input">
					<text class="search-icon">🔍</text>
					<input type="text" placeholder="搜索信息" v-model="searchText" @input="onSearchInput" />
				</view>
			</view>
		</view>
		
		<!-- 信息推送区域 -->
		<view class="info-section">
			<view class="section-title">
				<text>猜你喜欢</text>
				<view class="more-btn" @click="viewMore">
					<text>更多</text>
					<text class="arrow-icon">→</text>
				</view>
			</view>
			
			<!-- 信息列表 -->
			<view class="info-list">
				<view class="info-item" v-for="(item, index) in infoList" :key="index" @click="viewInfo(item)">
					<view class="info-content">
						<view class="info-title">{{item.title}}</view>
						<view class="info-meta">
							<text class="info-source">{{item.source}}</text>
							<text class="info-time">{{item.time}}</text>
						</view>
					</view>
					<view :class="['info-tag', getItemTagClass(item.tag)]" v-if="item.tag">{{item.tag}}</view>
				</view>
			</view>
		</view>
		
		<!-- 我的活动区域 -->
		<view class="active-section">
			<view class="section-title">
				<text>我的活动</text>
				<view class="more-btn" @click="viewMyActives">
					<text>全部</text>
					<text class="arrow-icon">→</text>
				</view>
			</view>
			
			<!-- 活动列表 -->
			<view class="active-list">
				<view v-if="myActiveList.length > 0">
					<view class="active-item" v-for="(item, index) in myActiveList" :key="index" @click="viewActiveDetail(item)">
						<view class="active-date">
							<text class="active-month">{{item.month}}</text>
							<text class="active-day">{{item.day}}</text>
						</view>
						<view class="active-content">
							<view class="active-title">{{item.title}}</view>
							<view class="active-status">{{item.status}}</view>
						</view>
					</view>
				</view>
				<view class="no-active" v-else>
					<text class="no-active-icon">📝</text>
					<text class="no-active-text">暂无活动记录</text>
				</view>
			</view>
		</view>
		
		<!-- 推荐内容区域 -->
		<view class="recommend-section">
			<view class="section-title">
				<text>为你推荐</text>
			</view>
			
			<view class="recommend-list">
				<view class="recommend-item" v-for="(item, index) in recommendList" :key="index" @click="handleRecommendClick(item)">
					<view class="recommend-img" :style="{backgroundColor: item.color}"></view>
					<text class="recommend-title">{{item.title}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				searchText: '',
				// 信息列表数据 - 农行相关活动通知
				infoList: [
					{
						title: '农行杯学业竞赛启动，赢取丰厚奖金池',
						source: '农行厦大支行',
						time: '2024-09-01',
						tag: '火热进行中'
					},
					{
						title: '农行与校园社团联合活动，开启丰富多彩的校园生活',
						source: '农行厦大支行',
						time: '2024-09-15',
						tag: '即将开始'
					},
					{
						title: '农行虚拟股票交易大赛，模拟投资实战',
						source: '农行厦大支行',
						time: '2024-09-20',
						tag: '即将开始'
					},
					{
						title: '农行校园金融知识讲座系列',
						source: '农行厦大支行',
						time: '2024-08-25',
						tag: '已结束'
					}
				],
				// 我的活动数据
				myActiveList: [
					{
						month: '09',
						day: '10',
						title: '参加农行杯学业竞赛',
						status: '进行中'
					},
					{
						month: '10',
						day: '05',
						title: '校园编程竞赛',
						status: '已报名'
					},
					{
						month: '09',
						day: '25',
						title: '校园金融知识讲座',
						status: '已报名'
					}
				],
				// 推荐内容数据
				recommendList: [
					{
						title: '农行卡理财',
						color: '#fb8c00'
					},
					{
						title: '农行卡优惠福利',
						color: '#e53935'
					}
				]
			};
		},
		methods: {
			// 根据标签文本获取对应的CSS类
			getItemTagClass(tagText) {
				if (tagText.includes('火热进行中')) return 'tag-hot';
				if (tagText.includes('即将开始')) return 'tag-upcoming';
				if (tagText.includes('已结束')) return 'tag-ended';
				return '';
			},
			// 搜索输入处理
			onSearchInput(e) {
				// 这里可以实现实时搜索逻辑
				console.log('搜索内容:', this.searchText);
			},
			// 查看更多信息
			viewMore() {
				// 跳转到信息列表页面
				uni.navigateTo({
					url: '/pages/info/info'
				});
			},
			// 查看单个信息详情
		viewInfo(item) {
			// 使用uni.navigateTo跳转到活动详情页面，并传递活动标题作为参数
			uni.navigateTo({
				url: '/pages/home/activityDetail?id=' + encodeURIComponent(item.title)
			});
		},
			// 跳转到付款码页面
			goToPayCode() {
				uni.navigateTo({
					url: '/pages/payment/payCode'
				});
			},
			// 扫一扫功能
			scanQRCode() {
				// 在实际项目中，可以调用原生扫码API
				uni.showToast({
					title: '启动扫码功能',
					icon: 'none'
				});
			},
			// 处理推荐项点击
			handleRecommendClick(item) {
				if (item.title === '农行卡理财') {
					// 跳转到农行卡理财页面
					uni.navigateTo({
						url: '/pages/finance/agriFinance'
					});
				} else {
					// 其他推荐项的处理逻辑，可以根据需要添加
					uni.showToast({
						title: '即将开放：' + item.title,
						icon: 'none'
					});
				}
			},
			// 查看我的活动列表
			viewMyActives() {
				// 跳转到我的活动列表页面
				// 实际项目中可以导航到专门的活动页面
				uni.showToast({
					title: '查看全部活动',
					icon: 'none'
				});
			},
			// 查看活动详情
			viewActiveDetail(item) {
				// 跳转到我的活动详情页面，并传递活动数据
				uni.navigateTo({
					url: '/pages/home/myActivityDetail?activity=' + encodeURIComponent(JSON.stringify(item))
				});
			}
		}
	};
</script>

<style>
	.home-container {
		padding: 20rpx;
	}
	
	/* 快捷功能区域样式 */
	.quick-actions {
		display: flex;
		justify-content: space-around;
		background-color: white;
		border-radius: 12rpx;
		padding: 30rpx 0;
		margin-bottom: 20rpx;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}
	
	.quick-action-btn {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 30%;
	}
	
	.action-icon {
		font-size: 80rpx;
		margin-bottom: 10rpx;
	}
	
	.action-text {
		font-size: 28rpx;
		color: #333;
	}

	/* 搜索区域样式 */
	.search-header {
		margin-bottom: 30rpx;
	}

	.search-bar {
		padding: 20rpx;
		background-color: white;
		border-radius: 12rpx;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.search-input {
		display: flex;
		align-items: center;
		background-color: #f5f5f5;
		border-radius: 60rpx;
		padding: 0 30rpx;
		height: 72rpx;
	}

	.search-icon {
		font-size: 32rpx;
		margin-right: 15rpx;
		color: #999;
	}

	.search-input input {
		flex: 1;
		font-size: 28rpx;
		color: #333;
		background: transparent;
	}

	/* 信息区域样式 */
	.info-section {
		margin-bottom: 30rpx;
	}

	.section-title {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20rpx 0;
		font-size: 32rpx;
		font-weight: bold;
		color: #333;
	}

	.more-btn {
		display: flex;
		align-items: center;
		font-size: 28rpx;
		color: #999;
	}

	.arrow-icon {
		font-size: 24rpx;
		margin-left: 5rpx;
	}

	/* 信息列表样式 */
	.info-list {
		background-color: white;
		border-radius: 12rpx;
		overflow: hidden;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}

	.info-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #f0f0f0;
	}

	.info-item:last-child {
		border-bottom: none;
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
		color: white;
		font-size: 24rpx;
		border-radius: 15rpx;
	}

	/* 不同状态标签的样式 */
	.tag-hot {
		background-color: #ff5252;
	}

	.tag-upcoming {
		background-color: #ff9800;
	}

	.tag-ended {
		background-color: #9e9e9e;
	}

	/* 我的活动区域样式 */
		.active-section {
			margin-bottom: 30rpx;
		}

		.active-list {
			background-color: white;
			border-radius: 12rpx;
			overflow: hidden;
			box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
		}

		.active-item {
			display: flex;
			align-items: center;
			padding: 30rpx;
			border-bottom: 1rpx solid #f0f0f0;
		}

		.active-item:last-child {
			border-bottom: none;
		}

		.active-date {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			width: 100rpx;
			height: 100rpx;
			background-color: #1e88e5;
			color: white;
			border-radius: 10rpx;
			margin-right: 20rpx;
		}

		.active-month {
			font-size: 24rpx;
			margin-bottom: 5rpx;
		}

		.active-day {
			font-size: 40rpx;
			font-weight: bold;
		}

		.active-content {
			flex: 1;
		}

		.active-title {
			font-size: 30rpx;
			color: #333;
			margin-bottom: 10rpx;
		}

		.active-status {
			font-size: 24rpx;
			color: #999;
		}

		.no-active {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 60rpx 20rpx;
			color: #999;
		}

		.no-active-icon {
			font-size: 80rpx;
			margin-bottom: 20rpx;
		}

		.no-active-text {
			font-size: 28rpx;
		}

		/* 推荐内容样式 */
		.recommend-section {
			margin-bottom: 100rpx;
		}

		.recommend-list {
			display: flex;
			flex-wrap: wrap;
			justify-content: space-between;
		}

		.recommend-item {
			width: 48%;
			background-color: white;
			border-radius: 12rpx;
			overflow: hidden;
			box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
			margin-bottom: 20rpx;
		}

	.recommend-img {
		height: 200rpx;
		border-radius: 12rpx 12rpx 0 0;
	}

	.recommend-title {
		display: block;
		padding: 20rpx;
		font-size: 28rpx;
		color: #333;
		text-align: center;
	}
</style>